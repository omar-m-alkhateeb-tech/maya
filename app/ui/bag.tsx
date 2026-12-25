"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { sizes, type Item } from "@/app/lib/store";
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  Check,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

type Bag = {
  items: Item[];
  ready: boolean;
  receipt: string;
  change: (next: Item[]) => void;
};
const BagContext = createContext<Bag | null>(null);
export const useBag = () => useContext(BagContext)!;
const storageKey = "chiestyle:bag:v1";
export function BagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [receipt, setReceipt] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (
        saved &&
        Array.isArray(saved.items) &&
        typeof saved.receipt === "string" &&
        saved.items.every(
          (i: Item) =>
            typeof i.slug === "string" &&
            (sizes as readonly string[]).includes(i.size) &&
            Number.isInteger(i.quantity) &&
            i.quantity >= 1 &&
            i.quantity <= 5,
        )
      ) {
        setItems(saved.items);
        setReceipt(saved.receipt);
      }
    } catch {}
    setReady(true);
  }, []);
  function change(next: Item[]) {
    const key = crypto.randomUUID();
    setReceipt(key);
    setItems(next);
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ items: next, receipt: key }),
      );
    } catch {}
  }
  return (
    <BagContext.Provider value={{ items, ready, receipt, change }}>
      {children}
    </BagContext.Provider>
  );
}

export function BagLink() {
  const { items } = useBag();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <Link
      href="/cart"
      className="bagLink"
      aria-label={"حقيبة التسوق، عدد القطع " + count}
    >
      <ShoppingBag size={22} strokeWidth={1.6} />
      {count > 0 && <span>{count}</span>}
    </Link>
  );
}

export function Quantity({
  value,
  update,
  disabled = false,
}: {
  value: number;
  update: (n: number) => void;
  disabled?: boolean;
}) {
  return (
    <div className="quantity" dir="ltr">
      <button
        type="button"
        disabled={disabled || value <= 1}
        onClick={() => update(value - 1)}
        aria-label="إنقاص الكمية"
      >
        <Minus size={15} />
      </button>
      <span>{value}</span>
      <button
        type="button"
        disabled={disabled || value >= 5}
        onClick={() => update(value + 1)}
        aria-label="زيادة الكمية"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}

export function Buy({ slug }: { slug: string }) {
  const { items, change, ready } = useBag();
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  function add() {
    if (!size) {
      setError("اختر المقاس أولًا.");
      return;
    }
    const existing = items.find((i) => i.slug === slug && i.size === size);
    if ((existing?.quantity ?? 0) + quantity > 5) {
      setError("الحدّ الأقصى خمس قطع من المقاس نفسه، بما فيها ما في الحقيبة.");
      return;
    }
    change(
      existing
        ? items.map((i) =>
            i === existing ? { ...i, quantity: i.quantity + quantity } : i,
          )
        : [...items, { slug, size, quantity }],
    );
    setAdded(true);
    setError("");
  }
  return (
    <div className="buy">
      <div className="flex justify-between items-center">
        <b>المقاس</b>
        <Link className="under" href="/sizes" target="_blank">
          دليل المقاسات
        </Link>
      </div>
      <div className="sizeRow" dir="ltr">
        {sizes.map((s) => (
          <button
            key={s}
            aria-pressed={s === size}
            onClick={() => {
              setAdded(false);
              setError("");
              setSize(s);
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="buyRow">
        <Quantity
          value={quantity}
          update={(n) => {
            setAdded(false);
            setError("");
            setQuantity(n);
          }}
        />
        <button className="btn" disabled={!ready} onClick={add}>
          <ShoppingBag size={18} /> أضف إلى الحقيبة
        </button>
      </div>
      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}
      {added && (
        <div className="notice" role="status">
          <span>
            <Check size={17} /> تمت الإضافة
          </span>
          <Link href="/cart">
            عرض الحقيبة <ArrowLeft size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
export function Remove({
  label,
  onRemove,
  disabled,
}: {
  label: string;
  onRemove: () => void;
  disabled: boolean;
}) {
  return (
    <button
      className="remove"
      disabled={disabled}
      aria-label={"حذف " + label}
      onClick={onRemove}
    >
      <Trash2 size={17} />
    </button>
  );
}
