import AtomCard from "../atoms/AtomCard.jsx";
import MainLayout from "../../components/Layouts/MainLayout.jsx";

const dashboardCards = [
  {
    title: "Dashboard 1",
    description: "Ringkasan aktivitas terbaru.",
  },
  {
    title: "Dashboard 2",
    description: "Pantau data dan perkembangan.",
  },
  {
    title: "Dashboard 3",
    description: "Lihat informasi penting di sini.",
  },
];

function PageDashboard() {
  return (
    <MainLayout>
      <section aria-labelledby="dashboard-heading">
        <header className="mb-6">
          <p className="mb-1 text-sm font-medium text-secondary">Ringkasan</p>
          <h1
            className="text-2xl font-bold text-defaultBlack sm:text-3xl"
            id="dashboard-heading"
          >
            Dashboard
          </h1>
        </header>
        <div className="grid gap-6 sm:grid-cols-12 sm:grid-rows-3">
          {dashboardCards.map(({ description, title }) => (
            <AtomCard
              as="article"
              className="sm:col-span-4"
              key={title}
            >
              <h2 className="mb-2 text-base font-semibold text-defaultBlack">
                {title}
              </h2>
              <p className="text-sm leading-relaxed text-secondary">
                {description}
              </p>
            </AtomCard>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}

export default PageDashboard;
