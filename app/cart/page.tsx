import { products } from "@/app/lib/data";
import { auth } from "@/auth";
import Cart from "@/app/ui/cart";
export const metadata = { title: "حقيبة التسوق" };
export default async function CartPage() {
  const [items, session] = await Promise.all([products(), auth()]);
  return (
    <section className="wrap pad">
      <h1>حقيبة التسوق</h1>
      <Cart products={items} loggedIn={!!session?.user?.email} />
    </section>
  );
}
