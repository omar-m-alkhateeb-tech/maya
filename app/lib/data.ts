import "server-only";
import { database } from "./db";
import { requireUser } from "./user";
import type { Product } from "./store";
import { searchPattern } from "./validation.mjs";
import { connection } from "next/server";

export type Filters = {
  query: string;
  category: string;
  sort: string;
  page: number;
};
const pageSize = 8;

export async function catalog({ query, category, sort, page }: Filters) {
  await connection();
  const sql = database();
  const pattern = searchPattern(query);
  const where = sql`WHERE (title ILIKE ${pattern} OR color ILIKE ${pattern} OR slug ILIKE ${pattern})
      AND (${category}::text='' OR category=${category})`;
  const order =
    sort === "low"
      ? sql`price, position`
      : sort === "high"
        ? sql`price DESC, position`
        : sql`position`;
  const [count] = await sql`SELECT count(*)::int AS n FROM products ${where}`;
  const pages = Math.max(1, Math.ceil(count.n / pageSize));
  const current = Math.min(pages, page);
  const items = await sql<Product[]>`SELECT * FROM products ${where}
    ORDER BY ${order} LIMIT ${pageSize} OFFSET ${(current - 1) * pageSize}`;
  return { items, current, pages, total: count.n };
}
export async function getProduct(slug: string) {
  await connection();
  const sql = database();
  const [product] = await sql<
    Product[]
  >`SELECT * FROM products WHERE slug=${slug}`;
  return product;
}
export async function products(limit = 100) {
  await connection();
  const sql = database();
  return sql<
    Product[]
  >`SELECT * FROM products ORDER BY position LIMIT ${limit}`;
}
export async function stats() {
  const user = await requireUser();
  const sql = database();
  const [row] =
    await sql`SELECT count(*)::int AS orders, coalesce(sum(total),0)::int AS total,
    (SELECT coalesce(sum(quantity),0)::int FROM order_items JOIN orders o ON o.id=order_id WHERE o.user_id=${user.id}) AS pieces
    FROM orders WHERE user_id=${user.id}`;
  return row;
}

type Purchase = {
  id: number;
  date: string;
  total: number;
  lines: {
    quantity: number;
    title: string;
    slug: string;
    size: string;
    price: number;
  }[];
};
export async function purchases(page: number, limit = 5) {
  const user = await requireUser();
  const sql = database();
  const [count] =
    await sql`SELECT count(*)::int AS n FROM orders WHERE user_id=${user.id}`;
  const pages = Math.max(1, Math.ceil(count.n / limit));
  const current = Math.min(pages, page);
  const orders = await sql<Purchase[]>`
    SELECT o.id,to_char(o.placed_at AT TIME ZONE 'Asia/Hebron','DD/MM/YYYY') AS date,o.total,
    json_agg(json_build_object('slug',p.slug,'title',p.title,'size',i.size,'price',i.price,'quantity',i.quantity)
    ORDER BY p.position,i.size) AS lines
    FROM orders o JOIN order_items i ON o.id=i.order_id JOIN products p ON p.slug=i.slug
    WHERE o.user_id=${user.id} GROUP BY o.id ORDER BY o.id DESC LIMIT ${limit} OFFSET ${(current - 1) * limit}`;
  return { orders, current, pages };
}
