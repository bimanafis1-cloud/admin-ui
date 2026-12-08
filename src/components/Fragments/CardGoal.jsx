import { Gauge, gaugeClasses } from "@mui/x-charts/Gauge";
import AtomCard from "../../Latihan/atoms/AtomCard.jsx";

function CardGoal() {
  return (
    <AtomCard as="article" className="lg:col-span-4">
      <div>
        <p className="text-sm text-secondary">Target tabungan</p>
        <h2 className="mt-2 text-lg font-semibold text-defaultBlack">Liburan akhir tahun</h2>
      </div>
      <div className="mt-0 flex justify-center" aria-label="Progres tabungan: 68 persen">
        <Gauge
          endAngle={110}
          height={75}
          innerRadius="78%"
          outerRadius="100%"
          startAngle={-110}
          sx={{
            [`& .${gaugeClasses.valueText}`]: { fontSize: 24, fontWeight: 700, fill: "#191919" },
            [`& .${gaugeClasses.valueArc}`]: { fill: "#d49b1c" },
            [`& .${gaugeClasses.referenceArc}`]: { fill: "#f3f3f3" },
          }}
          text={() => "68%"}
          value={68}
          valueMax={100}
          width={148}
        />
      </div>
      <div className="flex justify-between text-xs text-secondary">
        <span>Rp 6.800.000</span>
        <span>Target Rp 10.000.000</span>
      </div>
    </AtomCard>
  );
}

export default CardGoal;