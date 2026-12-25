import Link from "next/link";
import { LogOut } from "lucide-react";
import { requireUser } from "@/app/lib/user";
import { logout } from "@/app/lib/actions";
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  return (
    <section className="wrap pad account">
      <div className="sectionHead">
        <h1>أهلًا، {user.name}</h1>
        <form action={logout}>
          <button className="more">
            <LogOut size={17} /> تسجيل الخروج
          </button>
        </form>
      </div>
      <nav className="accountNav">
        <Link href="/dashboard">حسابي</Link>
        <Link href="/dashboard/orders">طلباتي</Link>
      </nav>
      {children}
    </section>
  );
}
