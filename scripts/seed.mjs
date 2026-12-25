import postgres from 'postgres';
import { products } from './products.mjs';

export async function seed() {
  const { DATABASE_URL, AUTH_SECRET } = process.env;
  if (!DATABASE_URL || !AUTH_SECRET || AUTH_SECRET.length < 32) {
    throw new Error(
      'Configure DATABASE_URL and a random AUTH_SECRET of at least 32 characters.',
    );
  }
  const db = postgres(DATABASE_URL, {
    max: 1,
    onnotice: () => {},
    connect_timeout: 12,
  });
  try {
    await db.begin(async (sql) => {
      await sql`SELECT pg_advisory_xact_lock(78381782)`;
      await sql`CREATE SCHEMA IF NOT EXISTS chiestyle`;
      // No public schema in the path, even if a table with the same name exists.
      await sql`SET LOCAL search_path TO chiestyle`;
      await sql`CREATE TABLE IF NOT EXISTS users(
      id serial PRIMARY KEY, name varchar(64) NOT NULL, email varchar(160) UNIQUE NOT NULL,
      password_hash text NOT NULL, failures integer NOT NULL DEFAULT 0, blocked_until timestamptz)`;
      await sql`CREATE TABLE IF NOT EXISTS products(
      slug text PRIMARY KEY, title text NOT NULL, category text NOT NULL CHECK(category IN ('women','men')),
      color text NOT NULL, description text NOT NULL, price int NOT NULL CHECK(price>0), position int NOT NULL)`;
      await sql`CREATE TABLE IF NOT EXISTS orders(
      id serial PRIMARY KEY, user_id int NOT NULL REFERENCES users(id), receipt uuid NOT NULL,
      placed_at timestamptz NOT NULL DEFAULT now(), total int NOT NULL CHECK(total>0),
      UNIQUE(user_id,receipt))`;
      await sql`CREATE INDEX IF NOT EXISTS by_customer ON orders(user_id, id DESC)`;
      await sql`CREATE TABLE IF NOT EXISTS order_items(
      order_id int NOT NULL REFERENCES orders(id), slug text NOT NULL REFERENCES products(slug),
      size text NOT NULL CHECK(size IN ('XS','S','M','L','XL','XXL')),
      quantity int NOT NULL CHECK(quantity BETWEEN 1 AND 5),
      price int NOT NULL CHECK(price>0), PRIMARY KEY(order_id,slug,size))`;
      await sql`INSERT INTO products ${sql(products)} ON CONFLICT (slug) DO NOTHING`;
    });
    console.log('chiestyle schema ready');
  } catch (err) {
    console.error(
      'Failed to initialize chiestyle:',
      err.code ?? 'connection error',
    );
    throw new Error('Database setup failed');
  } finally {
    await db.end();
  }
}
