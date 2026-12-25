import Link from "next/link";
import { Search, UserRound } from "lucide-react";
import { BagLink } from "./bag";

export function Brand() {
  return (
    <Link className="brand" dir="ltr" href="/" aria-label="chiestyle الرئيسية">
      chiestyle
    </Link>
  );
}
export function Header() {
  return (
    <header className="header">
      <div className="wrap head">
        <nav aria-label="أقسام المتجر">
          <Link href="/shop">كل القطع</Link>
          <Link href="/shop?category=women">نساء</Link>
          <Link href="/shop?category=men">رجال</Link>
          <Link href="/sizes">المقاسات</Link>
        </nav>
        <Brand />
        <div className="tools">
          <BagLink />
          <Link href="/dashboard" aria-label="حسابي">
            <UserRound size={22} strokeWidth={1.6} />
          </Link>
          <Link href="/shop?focus=1" aria-label="البحث">
            <Search size={22} strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap footer">
        <Brand />
        <nav>
          <Link href="/shop">المتجر</Link>
          <Link href="/dashboard/orders">طلباتي</Link>
          <Link href="/sizes">دليل المقاسات</Link>
        </nav>
        <small>متجر تعليمي · لا دفع أو شحن فعلي</small>
      </div>
    </footer>
  );
}
