import test from 'node:test';
import assert from 'node:assert/strict';
import {
  credentials,
  pageNumber,
  safeReturn,
  searchPattern,
} from '../app/lib/validation.mjs';

test("Credentials normalize email and respect bcrypt's byte limit", () => {
  const password = 'ن'.repeat(36);
  assert.equal(
    credentials.parse({ email: ' A@Example.org ', password }).email,
    'a@example.org',
  );
  assert.equal(
    credentials.safeParse({ email: 'a@example.org', password: password + 'x' })
      .success,
    false,
  );
  assert.equal(
    credentials.safeParse({ email: 'invalid', password }).success,
    false,
  );
});
test('Only return local dashboard paths', () => {
  assert.equal(
    safeReturn('https://example.org/dashboard?a=1'),
    '/dashboard?a=1',
  );
  for (const value of [
    'https://example.org/',
    '//example.org',
    '/dashboard/../login',
    '/dashboard-other',
  ])
    assert.equal(safeReturn(value), '/dashboard');
});
test('Invalid page numbers and SQL wildcard literals', () => {
  assert.equal(pageNumber('3'), 3);
  for (const value of ['-1', '2.2', '', null, Infinity])
    assert.equal(pageNumber(value), 1);
  assert.equal(searchPattern('a%b_c'), '%a\\%b\\_c%');
});

test('A shopper returns to the cart or to their filtered invoices', () => {
  assert.equal(safeReturn('/cart'), '/cart');
  assert.equal(
    safeReturn('/dashboard/invoices?query=shirt&page=2'),
    '/dashboard/invoices?query=shirt&page=2',
  );
});

test('Store seed data is stable and each item has a local photo', async () => {
  const { products } = await import('../scripts/products.mjs');
  const { access } = await import('node:fs/promises');
  assert.equal(products.length, 18);
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  for (const product of products) {
    assert.ok(Number.isInteger(product.price) && product.price > 0);
    await access(
      new URL(
        '../public/collection/' + product.slug + '.webp',
        import.meta.url,
      ),
    );
  }
});

test('The native Credentials password comparison accepts and rejects correctly', async () => {
  const { default: bcrypt } = await import('bcrypt');
  const { randomUUID } = await import('node:crypto');
  const candidate = randomUUID();
  const stored = await bcrypt.hash(candidate, 10);
  assert.equal(await bcrypt.compare(candidate, stored), true);
  assert.equal(await bcrypt.compare(candidate + 'x', stored), false);
});
