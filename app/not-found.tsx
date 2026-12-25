import Link from "next/link";
export default function Missing() {
  return (
    <div className="empty">
      <h1>لم نجد هذه الصفحة</h1>
      <Link href="/shop" className="btn">
        العودة للمتجر
      </Link>
    </div>
  );
}
