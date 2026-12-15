import { BarChart } from "@mui/x-charts/BarChart";
import AtomCard from "../../Latihan/atoms/AtomCard.jsx";
import { useThemeContext } from "../../context/themeContext.jsx";

const monthlySpending = [
  { day: "17 Sun", thisWeek: 25000, lastWeek: 50000 },
  { day: "18 Mon", thisWeek: 50000, lastWeek: 10000 },
  { day: "19 Tue", thisWeek: 10000, lastWeek: 50000 },
  { day: "20 Wed", thisWeek: 50000, lastWeek: 50000 },
  { day: "21 Thu", thisWeek: 50000, lastWeek: 10000 },
  { day: "22 Fri", thisWeek: 25000, lastWeek: 10000 },
  { day: "23 Sat", thisWeek: 50000, lastWeek: 10000 },
];

function CardStatistic() {
  const { theme: themeMode } = useThemeContext();

  return (
    <AtomCard as="article">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-defaultBlack">Statistics</h2>
          <p className="mt-1 text-xs text-secondary">Weekly Comparison</p>
        </div>
        <p className="text-sm font-semibold text-defaultBlack">This week</p>
      </div>
      <div aria-label="Grafik perbandingan pengeluaran mingguan" className="mt-4 w-full" role="img">
        <BarChart
          colors={["#e8e8e8", themeMode.color]}
          dataset={monthlySpending}
          height={180}
          margin={{ left: 8, right: 8, top: 16, bottom: 28 }}
          series={[{
            dataKey: "thisWeek",
            label: "This Week",
            valueFormatter: (value) => `Rp ${value.toLocaleString("id-ID")}`,
          }, {
            dataKey: "lastWeek",
            label: "Last Week",
            valueFormatter: (value) => `Rp ${value.toLocaleString("id-ID")}`,
          }]}
          xAxis={[{ dataKey: "day", scaleType: "band" }]}
          yAxis={[{ max: 50000, valueFormatter: (value) => value.toLocaleString("id-ID") }]}
        />
      </div>
    </AtomCard>
  );
}

export default CardStatistic;