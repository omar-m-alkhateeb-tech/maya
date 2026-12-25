'use client';
export default function Failed({ reset }: { reset: () => void }) {
  return (
    <div className="empty">
      <h1>تعذّر تحميل البيانات</h1>
      <p>تأكّد من اتصالك ثم أعد المحاولة.</p>
      <button className="btn" onClick={reset}>
        إعادة المحاولة
      </button>
    </div>
  );
}
