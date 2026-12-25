import Link from 'next/link';
import Image from 'next/image';
import { photo, money, type Product } from '@/app/lib/store';
export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="products">
      {items.map((p) => (
        <Link href={'/shop/' + p.slug} className="card" key={p.slug}>
          <div className="shot">
            <Image
              width={414}
              height={414}
              sizes="(max-width:700px) 47vw, 24vw"
              src={photo(p.slug)}
              alt={p.title + '، ' + p.color}
            />
          </div>
          <div className="priceRow">
            <h3>{p.title}</h3>
            <bdi>{money(p.price)}</bdi>
          </div>
          <small>{p.color}</small>
        </Link>
      ))}
    </div>
  );
}
export function LoadingGrid() {
  return (
    <div className="products" role="status" aria-label="جارٍ تحميل القطع">
      {[1, 2, 3, 4].map((i) => (
        <div className="placeholder" key={i} />
      ))}
    </div>
  );
}
