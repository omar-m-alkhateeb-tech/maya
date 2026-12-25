import { Orders } from "@/app/ui/orders";
import { pageNumber } from "@/app/lib/validation.mjs";
export const metadata = { title: "طلباتي" };
export default async function OrderHistory({
  searchParams,
}: {
  searchParams: Promise<{ placed?: string; page?: string }>;
}) {
  const params = await searchParams;
  return (
    <>
      <h2>طلباتي</h2>
      <Orders page={pageNumber(params.page)} placed={params.placed} />
    </>
  );
}
