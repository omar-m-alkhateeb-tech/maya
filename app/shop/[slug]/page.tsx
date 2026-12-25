import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProduct } from '@/app/lib/data';
import { photo, labels, money } from '@/app/lib/store';
import { Buy } from '@/app/ui/bag';
export const metadata = { title: 'تفاصيل القطعة' };
export default async function Detail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  return (
    <section className="wrap pad detail">
      <Image
        src={photo(slug)}
        alt={product.title + '، ' + product.color}
        width={414}
        height={414}
        preload
        className="bigPhoto"
      />
      <div>
        <nav className="crumb">
          <Link href="/shop">المتجر</Link> /{' '}
          <Link href={'/shop?category=' + product.category}>
            {labels[product.category]}
          </Link>
        </nav>
        <h1>{product.title}</h1>
        <div className="productPrice">
          <bdi>{money(product.price)}</bdi>
        </div>
        <p>{product.description}</p>
        <p>
          اللون · <strong>{product.color}</strong>
        </p>
        <Buy slug={slug} key={slug} />
      </div>
    </section>
  );
}
