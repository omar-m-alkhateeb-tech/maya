import { database } from '@/app/lib/db';
async function listInvoices() {
  const sql = database();
  return sql`SELECT o.total AS amount,p.title AS name FROM orders o
 JOIN order_items i ON i.order_id=o.id JOIN products p ON p.slug=i.slug
 ORDER BY o.id DESC LIMIT 5`;
}
export async function GET() {
  if (
    process.env.NODE_ENV !== 'development' ||
    process.env.COURSE_DB_DEMO !== '1' ||
    !['localhost', '127.0.0.1'].includes(
      new URL(process.env.DATABASE_URL || 'https://invalid.example').hostname,
    )
  )
    return new Response(null, { status: 404 });
  return Response.json(await listInvoices());
}
