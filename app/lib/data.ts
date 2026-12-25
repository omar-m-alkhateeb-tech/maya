import type { Revenue, Invoice, Customer } from './definitions';
import { money } from './store';
import 'server-only';
import { database } from './db';
import { requireUser } from './user';
import type { Product } from './store';
import { searchPattern } from './validation.mjs';
import { connection } from 'next/server';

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
    sort === 'low'
      ? sql`price, position`
      : sort === 'high'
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

export async function fetchCardData() {
  const { id } = await requireUser();
  const sql = database();
  const orders = sql`SELECT count(*)::int AS n FROM orders WHERE user_id=${id}`;
  const items = sql`SELECT coalesce(sum(i.quantity),0)::int AS n FROM order_items i JOIN orders o ON o.id=i.order_id WHERE o.user_id=${id}`;
  const totals = sql`SELECT coalesce(sum(total),0) AS total, coalesce(round(avg(total)),0) AS average FROM orders WHERE user_id=${id}`;
  const [[count], [pieces], [value]] = await Promise.all([
    orders,
    items,
    totals,
  ]);
  return {
    numberOfInvoices: count.n,
    numberOfItems: pieces.n,
    total: money(Number(value.total)),
    average: money(Number(value.average)),
  };
}

export async function fetchRevenue() {
  const { id } = await requireUser();
  const sql = database();
  // Optional chapter 8 exercise. Never delay production.
  if (process.env.NODE_ENV === 'development' && process.env.DEMO_SLOW === '1')
    await new Promise((resolve) => setTimeout(resolve, 3000));
  return sql<Revenue[]>`
    WITH months AS (
      SELECT date_trunc('month', now() AT TIME ZONE 'Asia/Hebron') - n*interval '1 month' AS m
      FROM generate_series(0,11) AS n
    )
    SELECT to_char(m, 'MM') AS month, (coalesce(sum(o.total),0)/100.0)::float8 AS revenue
    FROM months LEFT JOIN orders o ON o.user_id=${id}
      AND date_trunc('month', o.placed_at AT TIME ZONE 'Asia/Hebron')=m
    GROUP BY m ORDER BY m`;
}

// Match an order once even if several products share the search term.
function invoiceFilter(id: number, query: string) {
  const sql = database();
  const pattern = searchPattern(query);
  return sql`WHERE o.user_id=${id} AND (
    o.id::text ILIKE ${pattern} OR to_char(o.placed_at AT TIME ZONE 'Asia/Hebron','DD/MM/YYYY') ILIKE ${pattern}
    OR EXISTS (SELECT 1 FROM order_items i JOIN products p ON p.slug=i.slug
               WHERE i.order_id=o.id AND (p.title ILIKE ${pattern} OR p.color ILIKE ${pattern})))`;
}

const ITEMS_PER_PAGE = 6;
export async function fetchInvoicesPages(query: string) {
  const { id } = await requireUser();
  const sql = database();
  const [count] =
    await sql`SELECT count(*) AS n FROM orders o ${invoiceFilter(id, query)}`;
  return Math.ceil(Number(count.n) / ITEMS_PER_PAGE);
}

async function invoiceRows(query: string, limit: number, offset: number) {
  const { id } = await requireUser();
  const sql = database();
  return sql<Invoice[]>`
    SELECT o.id, o.total AS amount, to_char(o.placed_at AT TIME ZONE 'Asia/Hebron','DD/MM/YYYY') AS date,
      string_agg(DISTINCT p.title,'، ' ORDER BY p.title) AS name,
      '/collection/' || (array_agg(p.slug ORDER BY p.title))[1] || '.webp' AS image_url,
      sum(i.quantity)::int AS pieces
    FROM orders o JOIN order_items i ON o.id=i.order_id JOIN products p ON p.slug=i.slug
    ${invoiceFilter(id, query)}
    GROUP BY o.id ORDER BY o.placed_at DESC,o.id DESC LIMIT ${limit} OFFSET ${offset}`;
}
export async function fetchLatestInvoices() {
  return invoiceRows('', 5, 0);
}
export async function fetchFilteredInvoices(
  query: string,
  currentPage: number,
) {
  return invoiceRows(query, ITEMS_PER_PAGE, (currentPage - 1) * ITEMS_PER_PAGE);
}
export async function fetchCustomer(): Promise<Customer> {
  const { name, email } = await requireUser();
  const cards = await fetchCardData();
  return {
    name,
    email,
    orders: cards.numberOfInvoices,
    pieces: cards.numberOfItems,
    total: cards.total,
  };
}
