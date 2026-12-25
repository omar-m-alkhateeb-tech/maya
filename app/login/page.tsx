import Image from "next/image";
import hero from "@/public/campaign.webp";
import LoginForm from "@/app/ui/login-form";
import { safeReturn } from "@/app/lib/validation.mjs";
export const metadata = { title: "تسجيل الدخول" };
export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  return (
    <section className="wrap authPage">
      <LoginForm target={safeReturn(callbackUrl)} />
      <div>
        <Image src={hero} alt="" placeholder="blur" fill sizes="50vw" />
      </div>
    </section>
  );
}
