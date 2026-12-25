import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";
import { database } from "@/app/lib/db";
import { credentials } from "@/app/lib/validation.mjs";

export const { auth, handlers, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(input) {
        const parsed = credentials.safeParse(input);
        if (!parsed.success) return null;
        const { email, password } = parsed.data;
        const sql = database();
        const [user] = await sql`
          SELECT id, name, email, password_hash, blocked_until > now() AS blocked
          FROM users WHERE email = ${email}`;
        if (!user || user.blocked) return null;
        if (!(await bcrypt.compare(password, user.password_hash))) {
          await sql`UPDATE users SET
            blocked_until = CASE WHEN failures >= 4 THEN now() + interval '5 minutes' ELSE blocked_until END,
            failures = (failures + 1) % 5 WHERE id = ${user.id}`;
          return null;
        }
        await sql`UPDATE users SET failures=0, blocked_until=NULL WHERE id=${user.id}`;
        return { id: String(user.id), name: user.name, email: user.email };
      },
    }),
  ],
});
