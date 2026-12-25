'use client';

import { lusitana } from '@/app/ui/fonts';
import {
  AtSymbolIcon,
  KeyIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { Button } from '@/app/ui/button';
import { useActionState, useState } from 'react';
import { authenticate, register } from '@/app/lib/actions';
import { useSearchParams } from 'next/navigation';

export default function LoginForm() {
  const [creating, setCreating] = useState(false);
  return (
    <div className="authBox">
      <AccountForm key={String(creating)} creating={creating} />
      <button className="under" onClick={() => setCreating(!creating)}>
        {creating ? 'لديك حساب؟ سجّل الدخول' : 'مستخدم جديد؟ أنشئ حسابًا'}
      </button>
    </div>
  );
}
function AccountForm({ creating }: { creating: boolean }) {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';
  const [errorMessage, formAction, isPending] = useActionState(
    creating ? register : authenticate,
    undefined,
  );

  return (
    <form action={formAction} className="authForm">
      <div className="flex-1">
        <h1 className={`${lusitana.className} mb-3 text-2xl`}>
          {creating ? 'إنشاء حساب' : 'تسجيل الدخول'}
        </h1>
        <p>
          {callbackUrl === '/cart'
            ? 'أكمل دخولك للعودة إلى حقيبة التسوق.'
            : 'تابع طلباتك واحفظ مشترياتك التجريبية.'}
        </p>
        <div className="w-full">
          {creating && (
            <label className="block mt-5">
              الاسم
              <input
                className="rounded-md"
                autoComplete="name"
                required
                minLength={2}
                maxLength={64}
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          )}
          <div>
            <label
              className="mb-3 mt-5 block text-xs font-medium text-gray-900"
              htmlFor="email"
            >
              البريد الإلكتروني
            </label>
            <div className="relative">
              <input
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                id="email"
                type="email"
                name="email"
                dir="ltr"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={160}
                placeholder="you@example.com"
                required
              />
              <AtSymbolIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
          <div className="mt-4">
            <label
              className="mb-3 mt-5 block text-xs font-medium text-gray-900"
              htmlFor="password"
            >
              كلمة المرور
            </label>
            <div className="relative">
              <input
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                style={{ paddingRight: 55 }}
                id="password"
                type={show ? 'text' : 'password'}
                dir="ltr"
                autoComplete={creating ? 'new-password' : 'current-password'}
                name="password"
                maxLength={72}
                required
                minLength={creating ? 8 : 6}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs"
                onClick={() => setShow(!show)}
              >
                {show ? 'إخفاء' : 'إظهار'}
              </button>
              <KeyIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
        </div>
        {creating && (
          <small>استخدم 8 أحرف على الأقل وكلمة مرور خاصة بالتجربة.</small>
        )}
        <input type="hidden" name="redirectTo" value={callbackUrl} />
        <Button
          disabled={isPending}
          className="btn mt-4 w-full"
          aria-disabled={isPending}
        >
          {isPending
            ? 'لحظة من فضلك…'
            : creating
              ? 'إنشاء حساب'
              : 'تسجيل الدخول'}{' '}
          <ArrowRightIcon className="mr-auto rotate-180 h-5 w-5 text-gray-50" />
        </Button>
        <div
          className="flex items-end space-x-1"
          aria-live="polite"
          aria-atomic="true"
        >
          {errorMessage && (
            <>
              <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
              <p role="alert" className="alert text-sm">
                {errorMessage}
              </p>
            </>
          )}
        </div>
      </div>
    </form>
  );
}
