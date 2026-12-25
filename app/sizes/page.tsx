import Link from 'next/link';
import { sizes } from '@/app/lib/store';
export const metadata = { title: 'دليل المقاسات' };
export default function SizeGuide() {
  return (
    <section className="wrap pad guide">
      <h1>دليل المقاسات</h1>
      <p>
        قِس محيط الصدر عند أعرض نقطة ومحيط الخصر عند أضيق نقطة. القيم تقريبية
        بالسنتيمتر لهذا المتجر التعليمي.
      </p>
      {['النساء', 'الرجال'].map((label, i) => (
        <div key={label}>
          <h2>{label}</h2>
          <table>
            <thead>
              <tr>
                <th>المقاس</th>
                <th>محيط الصدر</th>
                <th>محيط الخصر</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((size, j) => {
                const chest = 78 + 8 * i + 6 * j;
                const waist = chest - 16;
                return (
                  <tr key={size}>
                    <th>{size}</th>
                    <td dir="ltr">
                      {chest} – {chest + 5}
                    </td>
                    <td dir="ltr">
                      {waist} – {waist + 5}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ))}
      <Link className="btn" href="/shop">
        العودة للمتجر
      </Link>
    </section>
  );
}
