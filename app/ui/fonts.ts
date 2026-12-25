import { Inter, Lusitana } from 'next/font/google';

export const inter = Inter({ variable: '--latin', subsets: ['latin'] });

export const lusitana = Lusitana({
  weight: ['400', '700'],
  subsets: ['latin'],
});

import localFont from 'next/font/local';
export const vazir = localFont({
  variable: '--arabic',
  src: [
    {
      path: '../../node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-arabic-wght-normal.woff2',
      weight: '100 900',
    },
    {
      path: '../../node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-latin-wght-normal.woff2',
      weight: '100 900',
    },
  ],
  display: 'swap',
});

export const bodoni = localFont({
  src: '../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-wght-normal.woff2',
  variable: '--display',
  weight: '400 900',
  display: 'swap',
});
