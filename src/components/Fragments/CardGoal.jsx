import AtomCard from "../../Latihan/atoms/AtomCard.jsx";

function CardGoal() {
  return (
    <AtomCard as="article" className="lg:col-span-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-secondary">Target tabungan</p>
          <h2 className="mt-2 text-lg font-semibold text-defaultBlack">Liburan akhir tahun</h2>
        </div>
        <span aria-hidden="true" className="rounded-md bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">68%</span>
      </div>
      <div aria-label="Progres tabungan 68 persen" className="mt-6 h-2 overflow-hidden rounded-full bg-gray-06" role="img">
        <div className="h-full w-[68%] rounded-full bg-amber-500" />
      </div>
      <div className="mt-3 flex justify-between text-xs text-secondary">
        <span>Rp 6.800.000</span>
        <span>Target Rp 10.000.000</span>
      </div>
    </AtomCard>
  );
}

export default CardGoal;