import type { Customer } from '@/app/lib/definitions';
import { lusitana } from '@/app/ui/fonts';
export default function CustomersTable({ customer }: { customer: Customer }) {
  return (
    <div className="w-full">
      <h1 className={`${lusitana.className} mb-6 text-xl md:text-2xl`}>
        بياناتي
      </h1>
      <div className="overflow-hidden rounded-md bg-stone-100 p-2">
        <table className="w-full bg-white text-start text-sm">
          <tbody>
            {[
              ['الاسم', customer.name],
              ['البريد الإلكتروني', customer.email],
              ['الطلبات', customer.orders],
              ['القطع', customer.pieces],
              ['مجموع الطلبات', customer.total],
            ].map(([label, value]) => (
              <tr key={label} className="border-b last:border-0">
                <th scope="row" className="p-4 text-start">
                  {label}
                </th>
                <td className="break-all p-3">
                  <bdi>{value}</bdi>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
