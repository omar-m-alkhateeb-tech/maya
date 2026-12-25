'use client';
import Search from './search';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
export function Filters() {
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  function update(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = new URLSearchParams(params);
    next.delete('focus');
    next.delete('page');
    if (e.target.value) next.set(e.target.name, e.target.value);
    else next.delete(e.target.name);
    router.replace(path + (next.size ? '?' + next : ''), { scroll: false });
  }
  return (
    <div className="filters">
      <Search placeholder="ابحث بالاسم أو اللون" />
      <select
        name="category"
        aria-label="القسم"
        value={params.get('category') ?? ''}
        onChange={update}
      >
        <option value="">كل الأقسام</option>
        <option value="women">نساء</option>
        <option value="men">رجال</option>
      </select>
      <select
        name="sort"
        aria-label="ترتيب القطع"
        value={params.get('sort') ?? ''}
        onChange={update}
      >
        <option value="">الترتيب المميز</option>
        <option value="low">الأقل سعرًا</option>
        <option value="high">الأعلى سعرًا</option>
      </select>
    </div>
  );
}
