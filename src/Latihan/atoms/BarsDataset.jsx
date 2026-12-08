import { BarChart } from "@mui/x-charts/BarChart";

const dataset = [
  { month: "Jan", london: 59, paris: 57, newYork: 86, seoul: 21 },
  { month: "Feb", london: 50, paris: 52, newYork: 78, seoul: 28 },
  { month: "Mar", london: 47, paris: 53, newYork: 106, seoul: 41 },
  { month: "Apr", london: 54, paris: 56, newYork: 92, seoul: 73 },
  { month: "May", london: 57, paris: 69, newYork: 92, seoul: 99 },
  { month: "Jun", london: 60, paris: 63, newYork: 103, seoul: 144 },
];

function valueFormatter(value) {
  return `${value} mm`;
}

export default function BarsDataset() {
  return (
    <BarChart
      dataset={dataset}
      xAxis={[{ dataKey: "month", scaleType: "band", label: "Bulan" }]}
      yAxis={[{ label: "Curah hujan (mm)", width: 62 }]}
      series={[
        { dataKey: "london", label: "London", valueFormatter },
        { dataKey: "paris", label: "Paris", valueFormatter },
        { dataKey: "newYork", label: "New York", valueFormatter },
        { dataKey: "seoul", label: "Seoul", valueFormatter },
      ]}
      height={300}
      margin={{ left: 62, right: 16, top: 24, bottom: 32 }}
    />
  );
}
