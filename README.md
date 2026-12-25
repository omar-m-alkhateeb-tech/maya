# chiestyle

[فتح المتجر على Render](https://chiestyle-asc7.onrender.com) · [تصفّح الملابس](https://chiestyle-asc7.onrender.com/shop) · [تسجيل الدخول أو إنشاء حساب](https://chiestyle-asc7.onrender.com/login)

متجر ملابس عربي للنساء والرجال مبني باستخدام Next.js App Router وTypeScript وPostgreSQL. يحوّل أفكار لوحة المعلومات في [دورة Next.js Learn](https://nextjs.org/learn) إلى كتالوج ملابس وصفحة حساب للمتسوّق. لغة الواجهة عربية والأسعار بالشيكل. يضم الكتالوج 18 قطعة تجريبية وصورًا مولّدة لهذا المشروع.

## تجربة المشروع

1. افتح «كل القطع» وجرّب البحث عن «قميص». اختر قسم النساء أو الرجال أو رتّب النتائج حسب السعر. امسح البحث وانتقل إلى صفحة أخرى. يحتفظ الرابط باختياراتك.
2. افتح أي قطعة، راجع دليل المقاسات واختر المقاس، ثم أضفها إلى الحقيبة. تستطيع تغيير الكمية من قطعة إلى خمس أو حذف القطعة. تُحفظ الحقيبة في هذا المتصفح.
3. انتقل إلى الحقيبة واضغط «تسجيل الدخول للمتابعة». اختر «مستخدم جديد؟ أنشئ حسابًا». استخدم بريدًا تجريبيًا صالح الصيغة وكلمة مرور خاصة بالتجربة من 8 أحرف على الأقل. لا يتطلب المشروع رسالة تحقق ولا توجد كلمة مرور مشتركة.
4. أكّد الطلب التجريبي. تظهر القطع والمقاسات والكميات والأسعار في «طلباتي». تعرض «حسابي» العدد والمجموع وأحدث طلبين. لا يوجد خصم مالي أو شحن أو حجز مخزون.
5. سجّل الخروج ثم افتح `/dashboard/orders`. يوجّهك التطبيق إلى شاشة الدخول ويعيدك إلى الصفحة المطلوبة عند نجاح التحقق.

## ربط الوحدات بملفات المشروع

| الوحدة | التطبيق العملي | أين أقرأ الكود؟ |
| --- | --- | --- |
| 1. Getting Started | يحدّد المشروع المكتبات وأوامر التطوير والبناء والتشغيل. | [package.json](package.json) |
| 2. CSS Styling | تنسيق عام وأدوات Tailwind وتنسيق خاص بصورة الواجهة. | [globals.css](app/globals.css) و[home.module.css](app/home.module.css) |
| 3. Optimizing Fonts and Images | تحميل خطّي Vazirmatn وBodoni Moda محليًا عبر next/font، واستخدام next/image مع صور WebP. | [layout.tsx](app/layout.tsx) و[products.tsx](app/ui/products.tsx) |
| 4. Creating Layouts and Pages | رأس وتذييل مشتركان للمتجر، وتخطيط فرعي للحساب والطلبات وصفحة ديناميكية لكل قطعة. | [تخطيط الحساب](app/dashboard/layout.tsx) و[المتجر](app/shop) |
| 5. Navigating Between Pages | روابط Link للتنقل وuseRouter للانتقال إلى الطلب بعد تأكيده. | [header.tsx](app/ui/header.tsx) و[cart.tsx](app/ui/cart.tsx) |
| 6. Setting Up Your Database | مخطط مستقل وأربعة جداول مرتبطة وبيانات أولية لا تتكرر عند إعادة التشغيل. | [setup.mjs](scripts/setup.mjs) و[products.mjs](scripts/products.mjs) |
| 7. Fetching Data | تنفّذ مكونات الخادم استعلامات SQL. يُحسب إجمالي الطلب على الخادم من الأسعار المحفوظة. | [data.ts](app/lib/data.ts) و[actions.ts](app/lib/actions.ts) |
| 8. Static and Dynamic Rendering | يبني Next.js دليل المقاسات مسبقًا، ويعرض المتجر والحساب وفق بيانات الطلب والجلسة. | [دليل المقاسات](app/sizes/page.tsx) و[صفحة الحساب](app/dashboard/page.tsx) |
| 9. Streaming | تعرض loading.tsx وSuspense هياكل انتظار إلى أن تجهز بيانات المنتجات وملخص الحساب. | [loading.tsx](app/shop/loading.tsx) و[الرئيسية](app/page.tsx) |
| 10. Adding Search and Pagination | يحدّث البحث الرابط بعد 300 مللي ثانية، وتعود النتائج إلى الصفحة الأولى عند التصفية. يحدّد LIMIT وOFFSET ثماني قطع في الصفحة. | [filters.tsx](app/ui/filters.tsx) و[صفحة المتجر](app/shop/page.tsx) |
| 14. Adding Authentication | تستخدم صفحة الدخول NextAuth.js وCredentials وZod وbcryptjs وServer Actions وProxy. | [auth.config.ts](auth.config.ts) و[auth.ts](auth.ts) و[proxy.ts](proxy.ts) و[نموذج الدخول](app/ui/login-form.tsx) |

## كيف يعمل تسجيل الدخول؟

يتبع المشروع [درس Adding Authentication](https://nextjs.org/learn/dashboard-app/adding-authentication). يستدعي النموذج إجراء authenticate عبر useActionState. يتحقق Zod من الصيغة، ثم يستدعي الإجراء signIn. يجلب المزوّد الحساب من قاعدة البيانات ويقارن كلمة المرور بالتجزئة باستخدام bcryptjs، وهو تطبيق JavaScript لخوارزمية bcrypt. بعد خمس محاولات فاشلة يتوقف الدخول للحساب خمس دقائق.

ينظّم Proxy الوصول إلى مسارات الحساب. تتحقق الدالة [requireUser](app/lib/user.ts) من الجلسة مجددًا في الخادم، ويستخدم الاستعلام معرّف صاحبها عند قراءة الطلبات وحفظها. ينهي signOut الجلسة ويعيد الزائر إلى الرئيسية. أُضيف التسجيل الذاتي لتجربة المتجر بحساب مستقل.

## قاعدة البيانات

يستخدم التطبيق المخطط `chiestyle` داخل PostgreSQL. لا تحتاج عملية التهيئة إلى حذف أو تغيير جداول المخططات الأخرى. العزل هنا على مستوى أسماء الجداول ومسار البحث داخل الاتصال. حساب قاعدة البيانات مشترك مع الخدمة الحالية.

| الجدول | الوظيفة |
| --- | --- |
| users | الاسم والبريد الفريد وتجزئة كلمة المرور ومعلومات محاولات الدخول. |
| products | معرّف القطعة واسمها وقسمها ولونها وسعرها ووصفها وترتيبها. |
| orders | معرّف المستخدم والتاريخ والمجموع ومرجع يمنع تكرار الطلب نفسه عند إعادة الإرسال. |
| order_items | ربط الطلب بالمنتج مع المقاس والكمية وسعر القطعة وقت الطلب. |

تُخزّن الأسعار بأجزاء الشيكل الصحيحة. يراجع الخادم السعر والكمية داخل معاملة واحدة قبل حفظ رأس الطلب وبنوده.

## التشغيل محليًا

تحتاج إلى Node.js 24 وPostgreSQL وقاعدة محلية يملك مستخدمها صلاحية إنشاء مخطط. بعد استنساخ المستودع، نفّذ الأوامر التالية.

```sh
git clone https://github.com/omar-m-alkhateeb-tech/maya.git
cd maya
npm ci
node -e "require('fs').copyFileSync('.env.example','.env.local',require('fs').constants.COPYFILE_EXCL)"
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

ضع الناتج العشوائي في AUTH_SECRET داخل `.env.local`، وأدخل رابط قاعدة PostgreSQL المحلية في DATABASE_URL. اترك AUTH_URL بالقيمة المحلية وافتح الموقع بنفس اسم المضيف. احتفظ بملف البيئة على جهازك فقط.

```sh
npm run db:setup
npm run dev
```

افتح [المتجر المحلي](http://localhost:3000). أوقف خادم التطوير قبل فحص نسخة الإنتاج.

```sh
npm test
npm run typecheck
npm run build
npm start
```

## النشر على Render

يصف [render.yaml](render.yaml) خدمة ويب مجانية في Oregon تتصل بقاعدة Render Postgres الموجودة باسم web في مساحة العمل نفسها عبر اتصال داخلي. ينشئ Render قيمة AUTH_SECRET، ويأخذ AUTH_URL عنوان الخدمة عند التشغيل. تُنفّذ التهيئة قبل بدء الخادم ويختبر المسار `/healthz` الاتصال. لا تضع كلمات المرور أو روابط الاتصال في المستودع.

إذا نقلت المشروع إلى مساحة أخرى، عدّل اسم مرجع القاعدة والمنطقة لتطابق قاعدة البيانات المستهدفة. النشر التلقائي معطّل، ويمكن نشر آخر تعديل من لوحة الخدمة عبر Manual Deploy. راجع [حدود الموارد المجانية](https://render.com/docs/free) قبل الاعتماد على الموقع لموعد تسليم.
