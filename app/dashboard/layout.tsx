import { requireUser } from '@/app/lib/user';
import SideNav from '@/app/ui/dashboard/sidenav';

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  return (
    <div className="wrap my-6 flex flex-col md:flex-row">
      <div className="w-full flex-none md:w-56">
        <SideNav />
      </div>
      <div className="min-w-0 grow py-5 md:px-6 lg:px-10">
        <p className="mb-2 break-words text-sm text-stone-600">
          أهلًا، {user.name}
        </p>
        {children}
      </div>
    </div>
  );
}
