import PropTypes from "prop-types";
import AtomCard from "../../Latihan/atoms/AtomCard.jsx";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);

function CardExpenseBreakdown({ data }) {
  return (
    <AtomCard as="article" className="lg:col-span-4">
      <h2 className="text-base font-semibold text-defaultBlack">Rincian pengeluaran</h2>
      <p className="mt-1 text-xs text-secondary">Bulan Juni 2026</p>
      <ul className="mt-5 space-y-4">
        {data.map((item) => (
          <li key={item.id}>
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="font-medium text-defaultBlack">{item.name}</span>
              <span className="text-secondary">{formatCurrency(item.amount)}</span>
            </div>
            <div aria-label={`${item.name}: ${item.percentage} persen`} className="h-1.5 overflow-hidden rounded-full bg-gray-06" role="img">
              <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </AtomCard>
  );
}

CardExpenseBreakdown.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    amount: PropTypes.number.isRequired,
    color: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    percentage: PropTypes.number.isRequired,
  })).isRequired,
};

export default CardExpenseBreakdown;