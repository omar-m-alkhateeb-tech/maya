'use client';

import {
  UserIcon,
  HomeIcon,
  ShoppingBagIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: 'حسابي', href: '/dashboard', icon: HomeIcon },
  {
    name: 'فواتيري',
    href: '/dashboard/invoices',
    icon: DocumentDuplicateIcon,
  },
  { name: 'طلباتي', href: '/dashboard/orders', icon: ShoppingBagIcon },
  { name: 'بياناتي', href: '/dashboard/customers', icon: UserIcon },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            aria-label={link.name}
            aria-current={pathname === link.href ? 'page' : undefined}
            href={link.href}
            className={clsx(
              'flex h-[48px] grow items-center justify-center gap-2 rounded-md p-1 flex-col md:flex-row text-sm font-medium hover:bg-orange-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-orange-100 text-blue-600': pathname === link.href,
                'bg-gray-50': pathname !== link.href,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="text-xs md:text-sm">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
