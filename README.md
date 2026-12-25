# chiestyle · متجر ملابس مبني على Acme

[المتجر على Render](https://chiestyle-asc7.onrender.com) · [تصفّح الملابس](https://chiestyle-asc7.onrender.com/shop) · [حسابي](https://chiestyle-asc7.onrender.com/dashboard) · [فواتيري](https://chiestyle-asc7.onrender.com/dashboard/invoices)

متجر تعليمي عربي للنساء والرجال. يحتوي على 18 قطعة، والأسعار بالشيكل. يمكنك اختيار المقاس والكمية وتسجيل طلب تجريبي دون دفع فعلي أو شحن أو حجز مخزون.

## أصل المشروع

بدأت هذه النسخة من [قالب Next.js Learn الرسمي](https://github.com/vercel/next-learn/tree/bb2558441a6673ab76c89914c25018bffa27a2ba/dashboard/starter-example). يعرض [التثبيت الأصلي داخل المستودع](https://github.com/omar-m-alkhateeb-tech/maya/tree/e91f609d7c6d4e18dafaa6b002dbd43f623258e8) الملفات الـ48 كما هي قبل التخصيص. بصمة شجرة Git هي `eb252510d9653e509fb1123ae4bec1ebeef66022`. شغّل الفرع الرئيسي للحصول على المتجر.

أمر إنشاء القالب في مجلد جديد، لمن يريد إعادة التجربة من البداية فقط

```sh
npx create-next-app@latest acme --example https://github.com/vercel/next-learn/tree/main/dashboard/starter-example --use-pnpm
```

## تجربة العرض

1. افتح المتجر واختر قسم النساء ثم الصفحة الثانية. ابحث عن «بليزر» وراقب عودة الصفحة إلى 1 في الرابط.
2. اختر المقاس M وأضف قطعتين من بليزر الكتان. يُظهر المتجر 478 شيكلًا. تظل الحقيبة محفوظة في المتصفح.
3. سجّل الدخول أو أنشئ حسابًا جديدًا بكلمة مرور خاصة بالتجربة من ثمانية أحرف على الأقل. بعد العودة إلى الحقيبة أكّد الطلب.
4. افتح «طلباتي» لتفاصيل المقاس والكمية، ثم «فواتيري» للبحث باللون أو الاسم أو رقم الطلب أو التاريخ. تظهر الصفحة الثانية بعد الطلب السابع.
5. افتح «حسابي» لعرض أربع بطاقات ورسم 12 شهرًا وأحدث خمس فواتير. تعرض «بياناتي» معلوماتك وحدك.
6. سجّل الخروج، ثم افتح `/dashboard/invoices` مباشرة. بعد تسجيل الدخول تعود إلى الصفحة المطلوبة.

## مطابقة وحدات Next.js Learn

| الدرس | التطبيق في chiestyle |
| --- | --- |
| [1 · Getting Started](https://nextjs.org/learn/dashboard-app/getting-started) | بدأنا بمثال Acme وpnpm. يضبط [package.json](package.json) أوامر التطوير والبناء، وتثبّت [نسخة القفل](pnpm-lock.yaml) الاعتماديات. |
| [2 · Css Styling](https://nextjs.org/learn/dashboard-app/css-styling) | تعمل Tailwind مع [التنسيق العام](app/ui/global.css) و[CSS Module](app/ui/home.module.css). تختار clsx تنسيق الرابط النشط والفاتورة. |
| [3 · Optimizing Fonts Images](https://nextjs.org/learn/dashboard-app/optimizing-fonts-images) | يحمّل [ملف الخطوط](app/ui/fonts.ts) Inter وLusitana عبر next/font/google وخطوط المتجر محليًا. تستخدم [الواجهة](app/page.tsx) next/image وخصائص العرض المتجاوب على الهاتف والحاسوب لصورة الحملة نفسها. |
| [4 · Creating Layouts And Pages](https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages) | يغلّف [تخطيط الحساب](app/dashboard/layout.tsx) صفحة الملخص و[الفواتير](app/dashboard/invoices/page.tsx) و[بيانات العميل](app/dashboard/customers/page.tsx) و[الطلبات](app/dashboard/orders/page.tsx). |
| [5 · Navigating Between Pages](https://nextjs.org/learn/dashboard-app/navigating-between-pages) | يستخدم [الشريط الجانبي](app/ui/dashboard/sidenav.tsx) و[روابطه](app/ui/dashboard/nav-links.tsx) كلًا من Link وusePathname وclsx لإظهار الصفحة النشطة. |
| [6 · Setting Up Your Database](https://nextjs.org/learn/dashboard-app/setting-up-your-database) | تُنشئ [التهيئة](scripts/seed.mjs) الجداول وتُدخل [بيانات المنتجات](scripts/products.mjs). تُتاح تجربتا [seed](app/seed/route.ts) و[query](app/query/route.ts) محليًا وفق الإعدادات أدناه. |
| [7 · Fetching Data](https://nextjs.org/learn/dashboard-app/fetching-data) | تجلب [دوال الخادم](app/lib/data.ts) بيانات البطاقات بالتوازي عبر Promise.all وتجمع قيمة طلبات المستخدم لكل شهر. تعرض أحدث خمس فواتير. |
| [8 · Static And Dynamic Rendering](https://nextjs.org/learn/dashboard-app/static-and-dynamic-rendering) | يُبنى [دليل المقاسات](app/sizes/page.tsx) مسبقًا. تُعرض بيانات الحساب بناء على الجلسة. يمكن تفعيل التأخير التدريبي محليًا. |
| [9 · Streaming](https://nextjs.org/learn/dashboard-app/streaming) | تحصر [مجموعة overview](app/dashboard/%28overview%29/page.tsx) نطاق [loading.tsx](app/dashboard/%28overview%29/loading.tsx) في الملخص. للبطاقات والرسم وأحدث الفواتير حدود Suspense منفصلة مع [هياكل انتظار](app/ui/skeletons.tsx). |
| [10 · Adding Search And Pagination](https://nextjs.org/learn/dashboard-app/adding-search-and-pagination) | ينتظر [البحث](app/ui/search.tsx) 300 مللي ثانية عبر useDebouncedCallback. يحدّث query ويعيد page إلى 1. تحافظ [روابط الصفحات](app/ui/invoices/pagination.tsx) على البحث. يعرض [الجدول](app/ui/invoices/table.tsx) ست فواتير باستخدام LIMIT وOFFSET. يستخدم المتجر ثماني قطع في الصفحة. |
| [14 · Adding Authentication](https://nextjs.org/learn/dashboard-app/adding-authentication) | تتبع [صفحة الدخول](app/login/page.tsx) و[نموذجها](app/ui/login-form.tsx) و[إجراء الخادم](app/lib/actions.ts) طريقة الدرس. يوجد شرح مفصل أدناه. |

## من يحمي الحساب؟

يفحص [Proxy](proxy.ts) الجلسة وفق [سياسة المسارات](auth.config.ts). يُسمح بتصفح المتجر والحقيبة، وتتطلب لوحة الحساب جلسة. يرسل النموذج عبر `useActionState` إلى `authenticate` الذي يمرر النموذج إلى `signIn('credentials', formData)`. يتحقق [المزوّد](auth.ts) من الصيغة باستخدام Zod، ويستدعي getUser ويقارن كلمة المرور بالتجزئة عبر bcrypt. يعمل زر الخروج بواسطة signOut في إجراء خادم داخل الشريط الجانبي.

تحافظ النسخة على التسجيل الذاتي وأسماء الأعمدة السابقة. تُجزّأ كلمة المرور في الخادم ولا تعاد التجزئة ضمن بيانات الجلسة. بعد خمس محاولات غير صحيحة لحساب موجود يُحجب تسجيل الدخول إليه خمس دقائق. تتحقق [requireUser](app/lib/user.ts) من المستخدم عند قراءة البيانات وكتابة الطلبات. تستخدم كل استعلامات الحساب معرّف المستخدم في الجلسة. لا تنشئ التهيئة حساب الدورة ذا كلمة المرور العامة.

## تكييف تطبيق الدروس للمتجر

يمثّل كل طلب فاتورة تجريبية، ويمثّل مجموع الطلبات الشهري مشتريات صاحب الحساب. تحافظ الصفحات على بنية Acme مع واجهة عربية ومكوّنات إضافية للملابس. المستخدم العادي لا يرى سجل عملاء المتجر. يستضيف Render التطبيق وPostgreSQL عوضًا عن خدمة Vercel التعليمية. تتوافق إصدارات الحزم مع Next.js 16 وNode.js 24.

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
pnpm install --frozen-lockfile
node -e "require('fs').copyFileSync('.env.example','.env.local',require('fs').constants.COPYFILE_EXCL)"
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

ضع الناتج العشوائي في AUTH_SECRET داخل `.env.local`، وأدخل رابط قاعدة PostgreSQL المحلية في DATABASE_URL. اترك AUTH_URL بالقيمة المحلية وافتح الموقع بنفس اسم المضيف. احتفظ بملف البيئة على جهازك فقط.

```sh
pnpm run db:setup
pnpm run dev
```

افتح [المتجر المحلي](http://localhost:3000). أوقف خادم التطوير قبل فحص نسخة الإنتاج.

```sh
pnpm test
pnpm run typecheck
pnpm run build
pnpm start
```

## تمارين محلية اختيارية

لتجربة الوحدة السادسة بقاعدة تجريبية على localhost أو 127.0.0.1، اضبط `COURSE_DB_DEMO=1` وأعد تشغيل خادم التطوير. افتح `/seed`، أنشئ طلبًا تجريبيًا ثم افتح `/query` لعرض عينة من الربط بين الطلبات وبنودها والقطع. يتوقف المساران في الإنتاج. لتجربة البث البطيء، اضبط `DEMO_SLOW=1` محليًا ثم أعد تشغيل خادم التطوير وافتح الملخص. يتأخر الرسم ثلاث ثوانٍ دون تعطيل بقية الأقسام.

## النشر على Render

يستخدم التطوير pnpm. احتفظنا بملف package-lock.json كذلك لأن خدمة Render القائمة تشغّل `npm ci --include=dev && npm test && npm run build`. يجب تحديث ملفي القفل عند تعديل الاعتماديات. يستخدم البناء اتصالًا بالإنترنت لتحميل خطّي Google. لا يحتاج البناء إلى رابط قاعدة البيانات. تقوم خدمة الويب بالتهيئة عند التشغيل.

يصف [render.yaml](render.yaml) خدمة ويب مجانية في Oregon تتصل بقاعدة Render Postgres الموجودة باسم web في مساحة العمل نفسها عبر اتصال داخلي. ينشئ Render قيمة AUTH_SECRET، ويأخذ AUTH_URL عنوان الخدمة عند التشغيل. تُنفّذ التهيئة قبل بدء الخادم ويختبر المسار `/healthz` الاتصال. لا تضع كلمات المرور أو روابط الاتصال في المستودع.

إذا نقلت المشروع إلى مساحة أخرى، عدّل اسم مرجع القاعدة والمنطقة لتطابق قاعدة البيانات المستهدفة. النشر التلقائي معطّل، ويمكن نشر آخر تعديل من لوحة الخدمة عبر Manual Deploy. راجع [حدود الموارد المجانية](https://render.com/docs/free) قبل الاعتماد على الموقع لموعد تسليم.
