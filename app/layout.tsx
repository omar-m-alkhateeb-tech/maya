import type { Metadata } from 'next';
import '@/app/ui/global.css';
import { inter, vazir, bodoni } from '@/app/ui/fonts';
import { BagProvider } from './ui/bag';
import { Header, Footer } from './ui/header';
export const metadata: Metadata = {
  title: {
    default: 'chiestyle | ملابس للنساء والرجال',
    template: '%s | chiestyle',
  },
  description:
    'تصفّح مجموعة chiestyle من الملابس النسائية والرجالية، واختر مقاسك واحفظ طلبك التجريبي.',
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${inter.className} ${inter.variable} ${vazir.variable} ${bodoni.variable} antialiased`}
      >
        <BagProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </BagProvider>
      </body>
    </html>
  );
}
