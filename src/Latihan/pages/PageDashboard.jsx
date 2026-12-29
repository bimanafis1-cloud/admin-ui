import MainLayout from "../../components/Layouts/MainLayout.jsx";
import CardBalance from "../../components/Fragments/CardBalance.jsx";
import CardGoal from "../../components/Fragments/CardGoal.jsx";
import CardUpcomingBill from "../../components/Fragments/CardUpcomingBill.jsx";
import CardRecentTransaction from "../../components/Fragments/CardRecentTransaction.jsx";
import CardStatistic from "../../components/Fragments/CardStatistic.jsx";
import CardExpenseBreakdown from "../../components/Fragments/CardExpenseBreakdown.jsx";
import { expensesBreakdowns, transactions, bills } from "../../data.jsx";

function PageDashboard() {
  return (
    <MainLayout>
      <section aria-labelledby="dashboard-heading">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-sm font-medium text-secondary">Ringkasan keuangan</p>
            <h1
              className="text-2xl font-bold text-defaultBlack sm:text-3xl"
              id="dashboard-heading"
            >
              Dashboard
            </h1>
          </div>
          <p className="text-sm text-secondary">Desember 2026</p>
        </header>
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          <CardBalance />
          <CardGoal />
          <CardUpcomingBill data={bills} />
          <div className="lg:col-span-4">
            <CardRecentTransaction data={transactions} />
          </div>
          <div className="space-y-5 lg:col-span-8">
            <CardStatistic />
            <CardExpenseBreakdown data={expensesBreakdowns} />
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export default PageDashboard;
