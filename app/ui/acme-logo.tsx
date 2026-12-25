import { ShoppingBagIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';

export default function AcmeLogo() {
  return (
    <div
      dir="ltr"
      className={`${lusitana.className} flex flex-row items-center leading-none text-white`}
    >
      <ShoppingBagIcon className="h-9 w-9 me-2" />
      <p className="text-[29px]">chiestyle</p>
    </div>
  );
}
