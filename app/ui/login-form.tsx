"use client";
import { useActionState, useState } from "react";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { authenticate } from "@/app/lib/actions";
export default function LoginForm({ target }: { target: string }) {
  const [register, setRegister] = useState(false);
  return (
    <div className="authBox">
      <h1>{register ? "إنشاء حساب" : "تسجيل الدخول"}</h1>
      <p>
        {target === "/cart"
          ? "أكمل دخولك للعودة إلى حقيبة التسوق."
          : "تابع طلباتك واحفظ مشترياتك التجريبية."}
      </p>
      <Form key={String(register)} target={target} register={register} />
      <button className="under" onClick={() => setRegister(!register)}>
        {register ? "لديك حساب؟ سجّل الدخول" : "مستخدم جديد؟ أنشئ حسابًا"}
      </button>
    </div>
  );
}
function Form({ target, register }: { target: string; register: boolean }) {
  const [error, action, busy] = useActionState(authenticate, "");
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  return (
    <form action={action} className="authForm">
      <input type="hidden" name="redirectTo" value={target} />
      <input
        type="hidden"
        name="mode"
        value={register ? "register" : "login"}
      />
      {register && (
        <label>
          الاسم
          <input
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
            minLength={2}
            maxLength={64}
          />
        </label>
      )}
      <label>
        البريد الإلكتروني
        <input
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          autoComplete="email"
          dir="ltr"
          placeholder="you@example.com"
          required
          maxLength={160}
        />
      </label>
      <label>
        كلمة المرور
        <span className="pass">
          <input
            name="password"
            type={show ? "text" : "password"}
            autoComplete={register ? "new-password" : "current-password"}
            dir="ltr"
            minLength={8}
            maxLength={72}
            required
          />
          <button
            type="button"
            aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
            onClick={() => setShow(!show)}
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </span>
        {register && (
          <small>استخدم 8 أحرف على الأقل وكلمة مرور خاصة بالتجربة.</small>
        )}
      </label>
      {error && (
        <p role="alert" className="alert">
          {error}
        </p>
      )}
      <button className="btn" disabled={busy}>
        {busy ? "لحظة من فضلك…" : register ? "إنشاء حساب" : "تسجيل الدخول"}
        <ArrowLeft size={18} />
      </button>
    </form>
  );
}
