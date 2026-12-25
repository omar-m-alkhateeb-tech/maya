import Image from 'next/image';
import hero from '@/public/campaign.webp';
import LoginForm from '@/app/ui/login-form';
import { Suspense } from 'react';
export const metadata = { title: 'تسجيل الدخول' };
export default function LoginPage() {
  return (
    <section className="wrap authPage">
      <Suspense fallback={<div>جارٍ التحميل…</div>}>
        <LoginForm />
      </Suspense>
      <div>
        <Image src={hero} alt="" placeholder="blur" fill sizes="50vw" />
      </div>
    </section>
  );
}
