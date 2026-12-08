import { useState } from "react";
import PropTypes from "prop-types";
import AtomCard from "../../Latihan/atoms/AtomCard.jsx";

const tabs = ["All", "Revenue", "Expense"];
const formatCurrency = (amount) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);

function CardRecentTransaction({ data }) {
  const [active, setActive] = useState("All");
  const filteredData = active === "All" ? data : data.filter(({ type }) => type === active);

  return (
    <AtomCard as="article" className="lg:col-span-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-defaultBlack">Transaksi terbaru</h2>
        <div aria-label="Filter transaksi" className="flex gap-4" role="tablist">
          {tabs.map((tab) => (
            <button
              aria-selected={active === tab}
              className={`border-b-2 pb-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${active === tab ? "border-primary text-primary" : "border-transparent text-secondary hover:text-defaultBlack"}`}
              key={tab}
              onClick={() => setActive(tab)}
              role="tab"
              type="button"
            >
              {tab === "All" ? "Semua" : tab === "Revenue" ? "Pemasukan" : "Pengeluaran"}
            </button>
          ))}
        </div>
      </div>
      <ul className="divide-y divide-gray-05">
        {filteredData.map((transaction) => (
          <li className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0" key={transaction.id}>
            <div className="flex min-w-0 items-center gap-3">
              <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${transaction.type === "Revenue" ? "bg-emerald-50 text-emerald-700" : "bg-gray-06 text-gray-01"}`}>
                {transaction.type === "Revenue" ? "+" : "-"}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-defaultBlack">{transaction.name}</p>
                <p className="mt-1 text-xs text-secondary">{transaction.category} · {transaction.date}</p>
              </div>
            </div>
            <span className={`shrink-0 text-sm font-semibold ${transaction.type === "Revenue" ? "text-emerald-700" : "text-defaultBlack"}`}>
              {transaction.type === "Revenue" ? "+ " : "- "}{formatCurrency(transaction.amount)}
            </span>
          </li>
        ))}
      </ul>
      {filteredData.length === 0 && <p className="py-8 text-center text-sm text-secondary">Belum ada transaksi.</p>}
    </AtomCard>
  );
}

CardRecentTransaction.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    amount: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    type: PropTypes.oneOf(["Revenue", "Expense"]).isRequired,
  })).isRequired,
};

export default CardRecentTransaction;