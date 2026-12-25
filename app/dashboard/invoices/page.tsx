import Pagination from '@/app/ui/invoices/pagination';
import Search from '@/app/ui/search';
import Table from '@/app/ui/invoices/table';
import { lusitana } from '@/app/ui/fonts';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';
import { fetchInvoicesPages } from '@/app/lib/data';
import { pageNumber } from '@/app/lib/validation.mjs';

export const metadata = { title: 'فواتيري' };
export default async function Page(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = String(searchParams?.query ?? '').slice(0, 80);
  const totalPages = await fetchInvoicesPages(query);
  const currentPage = Math.min(
    pageNumber(searchParams?.page),
    Math.max(1, totalPages),
  );
  return (
    <div className="w-full">
      <h1 className={`${lusitana.className} text-xl md:text-2xl mb-3`}>
        فواتيري
      </h1>
      <p className="mb-5 text-stone-600">
        ملخّص طلباتك التجريبية. لم تُخصم أي مبالغ.
      </p>
      <Search placeholder="ابحث برقم الطلب أو القطعة أو اللون أو التاريخ" />
      <Suspense
        key={query + ':' + currentPage}
        fallback={<InvoicesTableSkeleton />}
      >
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      {totalPages > 1 && (
        <nav aria-label="صفحات الفواتير" className="mt-5 flex justify-center">
          <Pagination totalPages={totalPages} />
        </nav>
      )}
    </div>
  );
}
