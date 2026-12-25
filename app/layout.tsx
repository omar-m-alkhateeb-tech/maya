import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const vazir = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-arabic-wght-normal.woff2",
      weight: "100 900",
    },
    {
      path: "../node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-latin-wght-normal.woff2",
      weight: "100 900",
    },
  ],
  display: "swap",
});
import { BagProvider } from "./ui/bag";
import { Header, Footer } from "./ui/header";

const bodoni = localFont({
  src: "../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-wght-normal.woff2",
  variable: "--display",
  weight: "400 900",
  display: "swap",
});
export const metadata: Metadata = {
  title: {
    default: "chiestyle | ملابس للنساء والرجال",
    template: "%s | chiestyle",
  },
  description:
    "تصفّح مجموعة chiestyle من الملابس النسائية والرجالية، واختر مقاسك واحفظ طلبك التجريبي.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={vazir.className + " " + bodoni.variable}>
        <BagProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </BagProvider>
      </body>
    </html>
  );
}
