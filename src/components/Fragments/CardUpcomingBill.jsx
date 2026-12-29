import PropTypes from "prop-types";
import AtomCard from "../../Latihan/atoms/AtomCard.jsx";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);

function CardUpcomingBill({ data }) {
  return (
    <AtomCard as="article" className="lg:col-span-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-defaultBlack">Tagihan mendatang</h2>
        <span className="text-xs font-medium text-secondary">Jan 2027</span>
      </div>
      <ul className="divide-y divide-gray-05">
        {data.map((bill) => (
          <li className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0" key={bill.id}>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-defaultBlack">{bill.name}</p>
              <p className="mt-1 text-xs text-secondary">Jatuh tempo {bill.dueDate}</p>
            </div>
            <span className="shrink-0 text-sm font-semibold text-defaultBlack">{formatCurrency(bill.amount)}</span>
          </li>
        ))}
      </ul>
    </AtomCard>
  );
}

CardUpcomingBill.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    amount: PropTypes.number.isRequired,
    dueDate: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  })).isRequired,
};

export default CardUpcomingBill;