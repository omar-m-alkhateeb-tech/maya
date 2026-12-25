"use client";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Search } from "lucide-react";

export function Filters() {
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const form = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (params.has("focus")) input.current?.focus();
    if (form.current) {
      for (const name of ["query", "category", "sort"]) {
        const control = form.current.elements.namedItem(
          name,
        ) as HTMLInputElement;
        if (control !== document.activeElement)
          control.value = params.get(name) ?? "";
      }
    }
  }, [params]);
  function update() {
    clearTimeout(timer.current);
    if (!form.current) return;
    const values = new FormData(form.current);
    const next = new URLSearchParams(params);
    next.delete("page");
    next.delete("focus");
    for (const key of ["query", "category", "sort"]) {
      const value = String(values.get(key) ?? "").trim();
      if (value) next.set(key, value);
      else next.delete(key);
    }
    router.replace(path + (next.size ? "?" + next : ""), { scroll: false });
  }
  return (
    <form
      className="filters"
      ref={form}
      onSubmit={(e) => {
        e.preventDefault();
        update();
      }}
    >
      <label className="search">
        <Search size={19} />
        <input
          ref={input}
          type="search"
          name="query"
          aria-label="البحث عن قطعة"
          placeholder="ابحث بالاسم أو اللون"
          maxLength={80}
          defaultValue={params.get("query") ?? ""}
          onChange={() => {
            clearTimeout(timer.current);
            timer.current = setTimeout(update, 300);
          }}
        />
      </label>
      <select
        name="category"
        aria-label="القسم"
        defaultValue={params.get("category") ?? ""}
        onChange={update}
      >
        <option value="">كل الأقسام</option>
        <option value="women">نساء</option>
        <option value="men">رجال</option>
      </select>
      <select
        name="sort"
        aria-label="ترتيب القطع"
        defaultValue={params.get("sort") ?? ""}
        onChange={update}
      >
        <option value="">الترتيب المميز</option>
        <option value="low">الأقل سعرًا</option>
        <option value="high">الأعلى سعرًا</option>
      </select>
    </form>
  );
}
