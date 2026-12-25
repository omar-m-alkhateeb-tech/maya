import { Suspense } from "react";
import Link from "next/link";
import { catalog, type Filters as Options } from "@/app/lib/data";
import { labels } from "@/app/lib/store";
import { pageNumber } from "@/app/lib/validation.mjs";
import { ProductGrid, LoadingGrid } from "@/app/ui/products";
import { Filters } from "@/app/ui/filters";

export const metadata = { title: "المتجر" };
async function Results(options: Options) {
  const { items, current, pages, total } = await catalog(options);
  if (!total)
    return (
      <div className="empty">
        <h2>لم نجد قطعًا مطابقة</h2>
        <p>جرّب اسمًا آخر أو اعرض كل الأقسام.</p>
        <Link href="/shop" className="btn">
          مسح التصفية
        </Link>
      </div>
    );
  return (
    <>
      <div className="count" aria-live="polite">
        عرض {(current - 1) * 8 + 1}–{(current - 1) * 8 + items.length} من{" "}
        {total}
      </div>
      <ProductGrid items={items} />
      {pages > 1 && (
        <nav className="pagination" aria-label="صفحات المنتجات">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => {
            const params = new URLSearchParams();
            for (const key of ["query", "category", "sort"] as const)
              if (options[key]) params.set(key, options[key]);
            if (n > 1) params.set("page", String(n));
            return (
              <Link
                aria-current={n === current ? "page" : undefined}
                key={n}
                href={"/shop" + (params.size ? "?" + params : "")}
              >
                {n}
              </Link>
            );
          })}
        </nav>
      )}
    </>
  );
}
export default async function Shop({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const q = await searchParams;
  const category =
    q.category === "women" || q.category === "men" ? q.category : "";
  const query = String(q.query ?? "").slice(0, 80);
  const options = {
    category,
    query,
    sort: q.sort === "low" || q.sort === "high" ? q.sort : "",
    page: pageNumber(q.page),
  };
  return (
    <section className="wrap pad">
      <h1>{category ? labels[category] : "كل القطع"}</h1>
      <Filters />
      <Suspense key={JSON.stringify(options)} fallback={<LoadingGrid />}>
        <Results {...options} />
      </Suspense>
    </section>
  );
}
