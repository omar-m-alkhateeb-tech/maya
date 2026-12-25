import {
  BanknotesIcon,
  CalculatorIcon,
  ShoppingBagIcon,
  InboxIcon,
} from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import { fetchCardData } from '@/app/lib/data';

const iconMap = {
  collected: BanknotesIcon,
  items: ShoppingBagIcon,
  average: CalculatorIcon,
  invoices: InboxIcon,
};

export default async function CardWrapper() {
  const { numberOfInvoices, numberOfItems, total, average } =
    await fetchCardData();
  return (
    <>
      <Card title="الطلبات" value={numberOfInvoices} type="invoices" />
      <Card title="القطع" value={numberOfItems} type="items" />
      <Card title="إجمالي الطلبات" value={total} type="collected" />
      <Card title="متوسط الطلب" value={average} type="average" />
    </>
  );
}

export function Card({
  title,
  value,
  type,
}: {
  title: string;
  value: number | string;
  type: 'invoices' | 'items' | 'average' | 'collected';
}) {
  const Icon = iconMap[type];

  return (
    <div className="rounded-xl bg-gray-50 p-2 shadow-sm">
      <div className="flex gap-2 py-3 px-1">
        {Icon ? <Icon className="h-5 w-5 text-gray-700" /> : null}
        <h3 className="text-sm font-medium">{title}</h3>
      </div>
      <p
        dir="ltr"
        className={`${lusitana.className}
          break-words rounded-xl bg-white px-1 py-5 text-center text-xl`}
      >
        {value}
      </p>
    </div>
  );
}
