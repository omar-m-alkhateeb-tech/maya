import { Orders } from '@/app/ui/orders';
import { pageNumber } from '@/app/lib/validation.mjs';
export const metadata = { title: 'طلباتي' };
export default async function OrderHistory({
  searchParams,
}: {
  searchParams: Promise<{ placed?: string; page?: string }>;
}) {
  const params = await searchParams;
  return (
    <>
      <h1 className="text-xl md:text-2xl">طلباتي</h1>
      <Orders page={pageNumber(params.page)} placed={params.placed} />
    </>
  );
}
