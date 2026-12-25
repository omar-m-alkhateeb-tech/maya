import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";
import { products } from "./lib/data";
import { ProductGrid, LoadingGrid } from "./ui/products";
import hero from "@/public/campaign.webp";
import styles from "./home.module.css";

async function Picks() {
  return <ProductGrid items={await products(4)} />;
}
export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <Image
          src={hero}
          alt="بليزر بني وقميص بولو عاجي من مجموعة تشي ستايل"
          fill
          preload
          placeholder="blur"
          sizes="100vw"
        />
        <div className={styles.copy}>
          <div className={styles.kicker}>المجموعة الجديدة</div>
          <h1>أناقة كلّ يوم</h1>
          <p>قصّات مريحة وألوان دافئة للنساء والرجال.</p>
          <Link href="/shop" className="btn">
            تسوّق الآن <ArrowLeft size={21} />
          </Link>
        </div>
      </section>
      <section className="wrap picks">
        <div className="sectionHead">
          <h2>اختياراتنا لك</h2>
          <Link className="more" href="/shop">
            عرض الكل <ArrowLeft size={17} />
          </Link>
        </div>
        <Suspense fallback={<LoadingGrid />}>
          <Picks />
        </Suspense>
      </section>
    </>
  );
}
