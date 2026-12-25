import Link from "next/link";
import Image from "next/image";
import { purchases } from "../lib/data";
import { money, photo } from "../lib/store";
export async function Orders({
  page,
  recent = false,
  placed,
}: {
  page: number;
  recent?: boolean;
  placed?: string;
}) {
  const { orders, pages, current } = await purchases(page, recent ? 2 : 5);
  if (!orders.length)
    return (
      <div className="empty">
        <p>لا توجد طلبات في حسابك بعد.</p>
        <Link href="/shop" className="btn">
          تصفّح الملابس
        </Link>
      </div>
    );
  return (
    <>
      {orders.map((order) => (
        <article className="order" key={order.id}>
          {String(order.id) === placed && (
            <p role="status" className="notice">
              تم حفظ طلبك التجريبي بنجاح.
            </p>
          )}
          <div className="orderHead">
            <b>الطلب رقم {order.id}</b>
            <bdi>{order.date}</bdi>
            <bdi>{money(order.total)}</bdi>
          </div>
          {order.lines.map((i) => (
            <div className="line" key={i.slug + i.size}>
              <Image src={photo(i.slug)} alt="" width={68} height={68} />
              <div className="grow">
                <Link href={"/shop/" + i.slug}>{i.title}</Link>
                <small>
                  المقاس <bdi>{i.size}</bdi> · الكمية {i.quantity}
                </small>
              </div>
              <bdi>{money(i.price * i.quantity)}</bdi>
            </div>
          ))}
        </article>
      ))}
      {!recent && pages > 1 && (
        <nav className="pagination" aria-label="صفحات الطلبات">
          {current > 1 && <Link href={"?page=" + (current - 1)}>السابق</Link>}
          <span>
            {current} / {pages}
          </span>
          {current < pages && (
            <Link href={"?page=" + (current + 1)}>التالي</Link>
          )}
        </nav>
      )}
    </>
  );
}
