import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { stats } from "../lib/data";
import { money } from "../lib/store";
import { Orders } from "../ui/orders";
import Loading from "./loading";
export const metadata = { title: "حسابي" };
async function Summary() {
  const row = await stats();
  return (
    <div className="stats">
      <div>
        الطلبات التجريبية<bdi>{row.orders}</bdi>
      </div>
      <div>
        عدد القطع<bdi>{row.pieces}</bdi>
      </div>
      <div>
        مجموع الطلبات<bdi>{money(row.total)}</bdi>
      </div>
    </div>
  );
}
export default function Dashboard() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Summary />
      </Suspense>
      <div className="sectionHead">
        <h2>أحدث الطلبات</h2>
        <Link className="more" href="/dashboard/orders">
          عرض الكل <ArrowLeft size={17} />
        </Link>
      </div>
      <Suspense fallback={<Loading />}>
        <Orders page={1} recent />
      </Suspense>
    </>
  );
}
