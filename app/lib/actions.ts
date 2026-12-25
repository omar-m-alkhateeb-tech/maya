'use server';
import { AuthError } from 'next-auth';
import { signIn } from '@/auth';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { database } from './db';
import { credentials, safeReturn } from './validation.mjs';
import { requireUser } from './user';
import { sizes, type Item } from './store';

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  formData.set('redirectTo', safeReturn(formData.get('redirectTo')));
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'تحقّق من البريد وكلمة المرور. بعد خمس محاولات خاطئة، انتظر خمس دقائق.';
        default:
          return 'تعذّر تسجيل الدخول الآن. حاول لاحقًا.';
      }
    }
    throw error;
  }
}

export async function register(prevState: string | undefined, form: FormData) {
  const values = credentials.safeParse({
    email: form.get('email'),
    password: form.get('password'),
  });
  if (!values.success)
    return 'أدخل بريدًا صالحًا وكلمة مرور من 8 أحرف على الأقل، بحد أقصى 72 بايت.';
  const { email, password } = values.data;

  const name = z.string().trim().min(2).max(64).safeParse(form.get('name'));
  if (!name.success) return 'اكتب اسمًا من حرفين إلى 64 حرفًا.';
  const sql = database();
  const hash = await bcrypt.hash(password, 11);
  const rows =
    await sql`INSERT INTO users(name,email,password_hash) VALUES(${name.data},${email},${hash})
      ON CONFLICT(email) DO NOTHING RETURNING id`;
  if (!rows.length) return 'البريد مسجّل بالفعل. اختر تسجيل الدخول.';

  form.delete('name');
  return authenticate(prevState, form);
}

const orderInput = z.object({
  receipt: z.uuid(),
  items: z
    .array(
      z.object({
        slug: z.string().regex(/^[a-z-]{1,60}$/),
        size: z.enum(sizes),
        quantity: z.int().min(1).max(5),
      }),
    )
    .min(1)
    .max(108),
  expected: z.int().positive(),
});
export async function checkout(
  items: Item[],
  receipt: string,
  expected: number,
) {
  const user = await requireUser();
  const input = orderInput.safeParse({ items, receipt, expected });
  if (
    !input.success ||
    new Set(items.map((i) => i.slug + ':' + i.size)).size !== items.length
  )
    return { error: 'تأكد من المقاسات والكميات في سلّتك.' };
  const sql = database();
  const result = await sql.begin(async (tx) => {
    // Recalculate from stored prices. A retried submission returns its first receipt.
    const rows =
      await tx`SELECT slug, price FROM products WHERE slug IN ${tx(items.map((i) => i.slug))} FOR SHARE`;
    const prices = new Map<string, number>(rows.map((r) => [r.slug, r.price]));
    const total = items.reduce(
      (sum, i) => sum + (prices.get(i.slug) ?? 0) * i.quantity,
      0,
    );
    if (items.some((i) => !prices.has(i.slug)) || total !== expected)
      return { error: 'تغيّرت بيانات المنتجات. حدّث الصفحة وراجع المجموع.' };
    const [created] =
      await tx`INSERT INTO orders(user_id,receipt,total) VALUES(${user.id},${receipt},${total})
      ON CONFLICT(user_id,receipt) DO NOTHING RETURNING id`;
    if (!created) {
      const [old] =
        await tx`SELECT id FROM orders WHERE user_id=${user.id} AND receipt=${receipt}`;
      return { id: Number(old.id) };
    }
    const lines = input.data.items.map((i) => ({
      ...i,
      order_id: created.id,
      price: prices.get(i.slug)!,
    }));
    await tx`INSERT INTO order_items ${tx(lines)}`;
    return { id: Number(created.id) };
  });
  revalidatePath('/dashboard', 'layout');
  return result;
}
