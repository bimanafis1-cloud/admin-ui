import { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { useSearchParams } from "react-router-dom";
import AtomCard from "../Latihan/atoms/AtomCard.jsx";
import MoleculeFormField from "../Latihan/molecules/MoleculeFormField.jsx";
import CardBalance from "../components/Fragments/CardBalance.jsx";
import CardGoal from "../components/Fragments/CardGoal.jsx";
import CardRecentTransaction from "../components/Fragments/CardRecentTransaction.jsx";
import CardStatistic from "../components/Fragments/CardStatistic.jsx";
import CardExpenseBreakdown from "../components/Fragments/CardExpenseBreakdown.jsx";
import MainLayout from "../components/Layouts/MainLayout.jsx";
import { bills, expensesBreakdowns, transactions } from "../data.jsx";
import { useThemeContext } from "../context/themeContext.jsx";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

const accounts = [
  { id: "main", name: "Rekening utama", bank: "BCA", number: "•••• 2841", balance: 18500000 },
  { id: "savings", name: "Tabungan liburan", bank: "Jago", number: "•••• 0912", balance: 6000000 },
];

const savingsGoals = [
  { id: "emergency", name: "Dana darurat", saved: 9000000, target: 20000000 },
  { id: "device", name: "Perangkat kerja", saved: 4500000, target: 12000000 },
];

function FinancePage({ title, description, children }) {
  return (
    <MainLayout>
      <section aria-labelledby="finance-page-heading" className="mx-auto max-w-7xl">
        <header className="mb-6">
          <p className="mb-1 text-sm font-medium text-secondary">Finebank.io</p>
          <h1
            className="text-2xl font-bold text-defaultBlack sm:text-3xl"
            id="finance-page-heading"
          >
            {title}
          </h1>
          <p className="mt-1 text-sm text-secondary">{description}</p>
        </header>
        {children}
      </section>
    </MainLayout>
  );
}

FinancePage.propTypes = {
  children: PropTypes.node.isRequired,
  description: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

export function BalancesPage() {
  return (
    <FinancePage title="Balances" description="Lihat saldo dan rekening yang terhubung.">
      <div className="grid min-w-0 gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <CardBalance />
        </div>
        <AtomCard as="section" className="min-w-0 lg:col-span-7">
          <h2 className="mb-4 text-base font-semibold text-defaultBlack">Rekening aktif</h2>
          <ul className="divide-y divide-gray-05">
            {accounts.map((account) => (
              <li
                className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                key={account.id}
              >
                <div>
                  <p className="font-medium text-defaultBlack">{account.name}</p>
                  <p className="mt-1 text-sm text-secondary">
                    {account.bank} · {account.number}
                  </p>
                </div>
                <p className="font-semibold text-defaultBlack">
                  {formatCurrency(account.balance)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-gray-05 pt-4 text-sm text-secondary">
            Total saldo semua rekening
            <strong className="float-right text-defaultBlack">
              {formatCurrency(accounts.reduce((total, account) => total + account.balance, 0))}
            </strong>
          </p>
        </AtomCard>
      </div>
    </FinancePage>
  );
}

export function TransactionsPage() {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get("q") || "");
  const filteredTransactions = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();
    if (!query) return transactions;

    return transactions.filter(({ name, category, type }) =>
      `${name} ${category} ${type}`.toLocaleLowerCase().includes(query),
    );
  }, [searchTerm]);

  return (
    <FinancePage title="Transaction" description="Telusuri pemasukan dan pengeluaran terbaru.">
      <div className="mb-5 max-w-md">
        <MoleculeFormField
          id="transaction-search"
          label="Cari transaksi"
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Nama, kategori, atau tipe"
          value={searchTerm}
        />
      </div>
      <CardRecentTransaction data={filteredTransactions} />
    </FinancePage>
  );
}

export function BillsPage() {
  const [paidBillIds, setPaidBillIds] = useState([]);
  const unpaidBills = bills.filter((bill) => !paidBillIds.includes(bill.id));

  function toggleBillPaid(billId) {
    setPaidBillIds((currentIds) =>
      currentIds.includes(billId)
        ? currentIds.filter((currentId) => currentId !== billId)
        : [...currentIds, billId],
    );
  }

  return (
    <FinancePage title="Bills" description="Pantau tagihan dan tandai yang sudah dibayar.">
      <div className="mb-5 grid gap-4 sm:grid-cols-2">
        <AtomCard>
          <p className="text-sm text-secondary">Belum dibayar</p>
          <p className="mt-2 text-2xl font-semibold text-defaultBlack">{unpaidBills.length}</p>
        </AtomCard>
        <AtomCard>
          <p className="text-sm text-secondary">Total tagihan</p>
          <p className="mt-2 text-2xl font-semibold text-defaultBlack">
            {formatCurrency(unpaidBills.reduce((total, bill) => total + bill.amount, 0))}
          </p>
        </AtomCard>
      </div>
      <AtomCard as="section">
        <h2 className="mb-3 text-base font-semibold text-defaultBlack">Tagihan mendatang</h2>
        {bills.length === paidBillIds.length ? (
          <p className="py-8 text-center text-sm text-secondary" role="status">
            Semua tagihan sudah ditandai lunas.
          </p>
        ) : (
          <ul className="divide-y divide-gray-05">
            {bills.map((bill) => {
              const isPaid = paidBillIds.includes(bill.id);
              return (
                <li
                  className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-2 last:pb-2"
                  key={bill.id}
                >
                  <div className="min-w-0">
                    <p className={`font-medium ${isPaid ? "text-secondary line-through" : "text-defaultBlack"}`}>
                      {bill.name}
                    </p>
                    <p className="mt-1 text-sm text-secondary">Jatuh tempo {bill.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-defaultBlack">
                      {formatCurrency(bill.amount)}
                    </span>
                    <button
                      aria-pressed={isPaid}
                      className="rounded-md border border-gray-05 px-3 py-2 text-sm font-medium text-defaultBlack transition-colors hover:bg-gray-06 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                      onClick={() => toggleBillPaid(bill.id)}
                      type="button"
                    >
                      {isPaid ? "Batalkan" : "Tandai lunas"}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </AtomCard>
    </FinancePage>
  );
}

export function ExpensesPage() {
  const totalExpenses = expensesBreakdowns.reduce((total, item) => total + item.amount, 0);

  return (
    <FinancePage title="Expenses" description="Pahami pengeluaran menurut kategori.">
      <AtomCard className="mb-5">
        <p className="text-sm text-secondary">Total pengeluaran Desember</p>
        <p className="mt-2 text-3xl font-semibold text-defaultBlack">
          {formatCurrency(totalExpenses)}
        </p>
      </AtomCard>
      <div className="grid min-w-0 gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7"><CardStatistic /></div>
        <div className="min-w-0 lg:col-span-5">
          <CardExpenseBreakdown data={expensesBreakdowns} />
        </div>
      </div>
    </FinancePage>
  );
}

export function GoalsPage() {
  return (
    <FinancePage title="Goals" description="Pantau progres target tabunganmu.">
      <div className="grid min-w-0 gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5"><CardGoal /></div>
        <div className="min-w-0 space-y-5 lg:col-span-7">
          {savingsGoals.map((goal) => {
            const percentage = Math.round((goal.saved / goal.target) * 100);
            return (
              <AtomCard as="article" key={goal.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-defaultBlack">{goal.name}</h2>
                    <p className="mt-1 text-sm text-secondary">
                      {formatCurrency(goal.saved)} dari {formatCurrency(goal.target)}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-primary">{percentage}%</span>
                </div>
                <div
                  aria-label={`${goal.name}: ${percentage} persen`}
                  aria-valuemax={100}
                  aria-valuemin={0}
                  aria-valuenow={percentage}
                  className="mt-4 h-2 overflow-hidden rounded-full bg-gray-06"
                  role="progressbar"
                >
                  <div className="h-full rounded-full bg-primary" style={{ width: `${percentage}%` }} />
                </div>
              </AtomCard>
            );
          })}
        </div>
      </div>
    </FinancePage>
  );
}

export function SettingsPage() {
  const { theme, setTheme, themes } = useThemeContext();

  return (
    <FinancePage title="Settings" description="Atur tampilan dashboard sesuai preferensimu.">
      <AtomCard as="section" className="max-w-3xl">
        <h2 className="text-base font-semibold text-defaultBlack">Warna aksen</h2>
        <p className="mt-1 text-sm text-secondary">
          Pilihan ini diterapkan ke seluruh dashboard dan disimpan di perangkat ini.
        </p>
        <div aria-label="Pilih tema warna" className="mt-5 flex flex-wrap gap-3" role="group">
          {themes.map((themeOption) => (
            <button
              aria-label={`Gunakan tema ${themeOption.name.replace("theme-", "")}`}
              aria-pressed={theme.name === themeOption.name}
              className={`${themeOption.bgcolor} h-9 w-9 rounded-md border-2 transition-transform hover:scale-105 ${theme.name === themeOption.name ? "border-defaultBlack" : "border-transparent"}`}
              key={themeOption.name}
              onClick={() => setTheme(themeOption)}
              type="button"
            />
          ))}
        </div>
        <p className="mt-4 text-sm text-secondary" role="status">
          Tema aktif: {theme.name.replace("theme-", "")}
        </p>
      </AtomCard>
    </FinancePage>
  );
}