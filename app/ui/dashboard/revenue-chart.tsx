import { generateYAxis } from '@/app/lib/utils';
import { CalendarIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import { fetchRevenue } from '@/app/lib/data';

export default async function RevenueChart() {
  const revenue = await fetchRevenue();

  const chartHeight = 208;
  const { yAxisLabels, topLabel } = generateYAxis(revenue);

  if (!revenue || revenue.length === 0) {
    return <p className="mt-4 text-gray-400">لا توجد بيانات.</p>;
  }

  return (
    <div className="w-full md:col-span-4">
      <h2 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        قيمة طلباتي بالشيكل
      </h2>
      <div className="rounded-xl bg-gray-50 p-4">
        <div
          dir="ltr"
          className="gap-x-1 sm:grid-cols-13 mt-0 grid grid-cols-12 items-end rounded-md bg-white p-4 md:gap-2"
        >
          {/* y-axis */}
          <div
            className="mb-7 hidden flex-col justify-between text-sm text-gray-400 sm:flex"
            style={{ height: `${chartHeight}px` }}
          >
            {yAxisLabels.map((label) => (
              <p key={label}>{label}</p>
            ))}
          </div>

          {revenue.map((month) => (
            <div key={month.month} className="flex flex-col items-center gap-2">
              {/* bars */}
              <div
                aria-label={month.month + ' / ' + month.revenue + ' ₪'}
                title={month.revenue + ' ₪'}
                role="img"
                className="w-full rounded-md bg-[#946047]"
                style={{
                  height: `${(chartHeight / topLabel) * month.revenue}px`,
                }}
              ></div>
              {/* x-axis */}
              <p className="text-xs text-stone-600">{month.month}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center pb-2 pt-6">
          <CalendarIcon className="h-5 w-5 text-gray-500" />
          <h3 className="ms-2 text-sm text-gray-500 ">آخر 12 شهرًا</h3>
        </div>
      </div>
    </div>
  );
}
