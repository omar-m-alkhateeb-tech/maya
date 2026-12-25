import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { database } from "./db";

// يستدعي كل استعلام محمي هذا الفحص حتى عند الوصول إليه من Server Action.
export const requireUser = cache(async () => {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) redirect("/login");
  const sql = database();
  const [user] = await sql<{ id: number; name: string; email: string }[]>`
    SELECT id,name,email FROM users WHERE email=${email}`;
  if (!user) redirect("/api/auth/signout");
  return user;
});
