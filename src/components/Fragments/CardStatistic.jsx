import AtomCard from "../../Latihan/atoms/AtomCard.jsx";

const monthlySpending = [
  { month: "Jan", amount: 48 },
  { month: "Feb", amount: 66 },
  { month: "Mar", amount: 54 },
  { month: "Apr", amount: 78 },
  { month: "Mei", amount: 61 },
  { month: "Jun", amount: 43 },
];

function CardStatistic() {
  return (
    <AtomCard as="article" className="lg:col-span-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-defaultBlack">Statistik pengeluaran</h2>
          <p className="mt-1 text-xs text-secondary">Perbandingan enam bulan terakhir</p>
        </div>
        <p className="text-sm font-semibold text-defaultBlack">Rp 6,3 jt</p>
      </div>
      <div aria-label="Grafik pengeluaran Januari sampai Juni" className="mt-6 flex h-32 items-end justify-between gap-3" role="img">
        {monthlySpending.map(({ amount, month }) => (
          <div className="flex h-full flex-1 flex-col items-center justify-end gap-2" key={month}>
            <div className="flex w-full flex-1 items-end rounded-t-sm bg-gray-06">
              <div className={`w-full rounded-t-sm ${month === "Jun" ? "bg-primary" : "bg-primary/40"}`} style={{ height: `${amount}%` }} />
            </div>
            <span className="text-xs text-secondary">{month}</span>
          </div>
        ))}
      </div>
    </AtomCard>
  );
}

export default CardStatistic;