import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcrypt';
import { database } from '@/app/lib/db';
import { z } from 'zod';
import type { User } from '@/app/lib/definitions';
import { authConfig } from './auth.config';

async function getUser(email: string): Promise<User | undefined> {
  try {
    const sql = database();
    const user = await sql<
      User[]
    >`SELECT id::text, name, email, password_hash AS password, blocked_until > now() AS blocked FROM users WHERE email=${email}`;
    return user[0];
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');
  }
}

export const { auth, handlers, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({
            email: z.string().trim().toLowerCase().max(160).email(),
            password: z
              .string()
              .min(6)
              .max(72)
              .refine((value) => Buffer.byteLength(value, 'utf8') <= 72),
          })
          .safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;

          const user = await getUser(email);
          if (!user || user.blocked) return null;

          const passwordsMatch = await bcrypt.compare(password, user.password);
          const sql = database();
          if (passwordsMatch) {
            await sql`UPDATE users SET failures=0, blocked_until=NULL WHERE id=${user.id}`;
            return { id: user.id, name: user.name, email: user.email };
          }
          await sql`UPDATE users SET
 blocked_until=CASE WHEN failures>=4 THEN now() + interval '5 minutes' ELSE blocked_until END,
 failures=(failures+1)%5 WHERE id=${user.id}`;
        }

        return null;
      },
    }),
  ],
});
