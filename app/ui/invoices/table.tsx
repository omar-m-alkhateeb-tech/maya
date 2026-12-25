import Image from 'next/image';
import { formatCurrency } from '@/app/lib/utils';
import { fetchFilteredInvoices } from '@/app/lib/data';

export default async function InvoicesTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const invoices = await fetchFilteredInvoices(query, currentPage);
  if (!invoices.length)
    return (
      <p className="py-12 text-center">
        {query ? 'لم نجد فواتير مطابقة.' : 'لا توجد فواتير حتى الآن.'}
      </p>
    );
  return (
    <div className="invoiceList mt-6 rounded-lg bg-stone-100 p-2">
      <div className="lg:hidden">
        {invoices.map((invoice) => (
          <article key={invoice.id} className="mb-2 rounded-md bg-white p-4">
            <div className="flex items-center gap-3 border-b pb-3">
              <Image
                className="rounded-md"
                width={52}
                height={52}
                src={invoice.image_url}
                alt=""
              />
              <div>
                <b>طلب رقم {invoice.id}</b>
                <p>{invoice.name}</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-between gap-2 pt-3 text-sm">
              <bdi>{invoice.date}</bdi>
              <span>الكمية {invoice.pieces}</span>
              <bdi>{formatCurrency(invoice.amount)}</bdi>
            </div>
          </article>
        ))}
      </div>
      <table className="hidden w-full text-sm lg:table">
        <thead>
          <tr>
            {['الطلب', 'القطع', 'الكمية', 'التاريخ', 'المجموع'].map((title) => (
              <th scope="col" key={title} className="px-3 py-4">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white">
          {invoices.map((invoice) => (
            <tr key={invoice.id} className="border-b last:border-0">
              <td className="p-3">{invoice.id}</td>
              <td className="p-3">
                <div className="flex items-center gap-3">
                  <Image
                    src={invoice.image_url}
                    alt=""
                    width={42}
                    height={42}
                    className="rounded-md"
                  />
                  {invoice.name}
                </div>
              </td>
              <td className="p-3">{invoice.pieces}</td>
              <td className="p-3">
                <bdi>{invoice.date}</bdi>
              </td>
              <td className="whitespace-nowrap p-3">
                <bdi>{formatCurrency(invoice.amount)}</bdi>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
