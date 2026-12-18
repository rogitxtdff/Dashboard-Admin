import {
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
} from "recharts";
import SectionTitle from "../../Components/common/SectionTitle";
import { chartData } from "../../utility/Home";

function DetailsInfo({
  usersCount,
  productsCount,
  commentsCount,
  ticketsCount,
}) {
  const data = chartData({
    productLength: productsCount,
    commentLength: commentsCount,
    ticketLength: ticketsCount,
    userLength: usersCount,
  });

  return (
    <section className="mt-10 overflow-hidden rounded-xl border border-[var(--border-light)] bg-[var(--bg-card)] p-6 shadow-sm md:p-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <SectionTitle title="آمار کلی اطلاعات" />
      </div>

      <div className="h-[300px] w-full md:h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="summary-bar-gradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke="var(--border-light)"
              strokeDasharray="4 6"
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "var(--text-muted)",
                fontSize: 13,
                fontFamily: "Vazirmatn",
              }}
              tickMargin={12}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "var(--text-faint)",
                fontSize: 12,
                fontFamily: "Vazirmatn",
              }}
              tickFormatter={(value) => Number(value).toLocaleString("fa-IR")}
              width={42}
            />
            <Tooltip
              cursor={{ fill: "rgba(52, 211, 153, 0.06)" }}
              contentStyle={{
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid var(--border-light)",
                borderRadius: "12px",
                color: "var(--text-primary)",
                fontFamily: "Vazirmatn",
                fontSize: "13px",
              }}
              formatter={(value) => [
                Number(value).toLocaleString("fa-IR"),
                "تعداد",
              ]}
            />
            <Bar
              dataKey="uv"
              name="تعداد"
              fill="#05df72"
              radius={[8, 8, 0, 0]}
              maxBarSize={64}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default DetailsInfo;
