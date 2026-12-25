"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useBag, Quantity, Remove } from "./bag";
import { photo, money, type Product } from "../lib/store";
import { checkout } from "../lib/actions";
import { ArrowLeft, ShoppingBag } from "lucide-react";
export default function Cart({
  products,
  loggedIn,
}: {
  products: Product[];
  loggedIn: boolean;
}) {
  const { ready, change, items, receipt } = useBag();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (!ready) return <p role="status">جارٍ تحميل الحقيبة…</p>;
  if (!items.length)
    return (
      <div className="empty">
        <ShoppingBag size={36} strokeWidth={1.3} />
        <h2>حقيبتك فارغة</h2>
        <Link href="/shop" className="btn">
          تصفّح المجموعة <ArrowLeft size={17} />
        </Link>
      </div>
    );
  const rows = items.map((i) => ({
    ...i,
    product: products.find((p) => p.slug === i.slug),
  }));
  const total = rows.reduce(
    (sum, i) => sum + i.quantity * (i.product?.price ?? 0),
    0,
  );
  async function submit() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await checkout(items, receipt, total);
      if (!("id" in result)) {
        setError(result.error);
        setBusy(false);
        return;
      }
      change([]);
      router.replace("/dashboard/orders?placed=" + result.id);
    } catch {
      setError("تعذّر تأكيد الطلب. راجع طلباتك أو حاول من جديد.");
      setBusy(false);
    }
  }
  return (
    <div className="basket">
      <div>
        {rows.map(({ slug, product: p, size, quantity }, i) => (
          <article className="line" key={slug + size}>
            {p && (
              <Image src={photo(slug)} alt={p.title} width={116} height={116} />
            )}
            <div className="grow">
              {p ? (
                <Link href={"/shop/" + slug}>
                  <h3>{p.title}</h3>
                </Link>
              ) : (
                "هذه القطعة لم تعد متاحة"
              )}
              <small>
                {p?.color} · المقاس <bdi>{size}</bdi>
              </small>
              <Quantity
                disabled={busy}
                value={quantity}
                update={(q) =>
                  change(
                    items.map((item, j) =>
                      i === j ? { ...item, quantity: q } : item,
                    ),
                  )
                }
              />
            </div>
            <div className="lineEnd">
              <bdi>{p && money(p.price * quantity)}</bdi>
              <Remove
                label={p?.title ?? slug}
                disabled={busy}
                onRemove={() => change(items.filter((_, j) => i !== j))}
              />
            </div>
          </article>
        ))}
      </div>
      <aside className="summary">
        <h2>ملخّص الطلب</h2>
        <div className="flex justify-between">
          <span>عدد القطع</span>
          <b>{items.reduce((sum, i) => sum + i.quantity, 0)}</b>
        </div>
        <div className="sum">
          <b>المجموع</b>
          <bdi>{money(total)}</bdi>
        </div>
        <p>طلب تجريبي يُحفظ في حسابك. لن يتم خصم مبلغ أو شحن أي قطعة.</p>
        {error && (
          <p role="alert" className="alert">
            {error}
          </p>
        )}
        {loggedIn ? (
          <button
            className="btn"
            disabled={busy || rows.some((r) => !r.product)}
            onClick={submit}
          >
            {busy ? "جارٍ التأكيد…" : "تأكيد الطلب التجريبي"}
          </button>
        ) : (
          <Link href="/login?callbackUrl=%2Fcart" className="btn">
            تسجيل الدخول للمتابعة
          </Link>
        )}
        <Link href="/shop" className="under">
          متابعة التسوّق
        </Link>
      </aside>
    </div>
  );
}
