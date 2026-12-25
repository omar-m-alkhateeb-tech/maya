import { database } from "@/app/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sql = database();
    await sql`SELECT 1 FROM users LIMIT 1`;
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 503 });
  }
}
