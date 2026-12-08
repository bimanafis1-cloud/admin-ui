import { useState } from "react";
import AtomCard from "../atoms/AtomCard.jsx";
import BarsDataset from "../atoms/BarsDataset.jsx";
import DotsMobileStepper from "../atoms/DotsMobileStepper.jsx";
import MainLayout from "../../components/Layouts/MainLayout.jsx";

const data = [
  { id: 1, desc: "Universitas" },
  { id: 2, desc: "Dian" },
  { id: 3, desc: "Nuswantoro" },
];

const daftar = [
  "Teknik Informatika",
  "Sistem Informasi",
  "Desain Komunikasi Visual",
  "Ilmu Komunikasi",
];

function PageDashboard() {
  const [selectedData, setSelectedData] = useState(null);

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
        <div className="grid gap-6 sm:grid-cols-12">
          <AtomCard
            as="article"
            className="sm:col-span-4 sm:row-span-2"
          >
            <h2 className="mb-4 text-base font-semibold text-defaultBlack">
              Pilih Data
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.map((item) => (
                <button
                  className={`rounded-full px-4 py-2 text-sm font-medium text-white transition-colors ${
                    selectedData?.id === item.id
                      ? "bg-primary"
                      : "bg-defaultBlack hover:bg-gray-01"
                  }`}
                  key={item.id}
                  onClick={() => setSelectedData(item)}
                  type="button"
                >
                  Tombol {item.id}
                </button>
              ))}
            </div>
            <div
              aria-live="polite"
              className="mt-4 rounded-md bg-gray-06 p-4 text-sm text-defaultBlack"
            >
              {selectedData ? selectedData.desc : "Silakan klik tombol"}
            </div>
          </AtomCard>

          <AtomCard as="article" className="sm:col-span-4">
            <h2 className="mb-3 text-base font-semibold text-defaultBlack">
              Program Studi
            </h2>
            <DotsMobileStepper data={daftar} />
          </AtomCard>

          <AtomCard as="article" className="sm:col-span-4">
            <h2 className="mb-2 text-base font-semibold text-defaultBlack">
              Dashboard 3
            </h2>
            <p className="text-sm leading-relaxed text-secondary">
              Lihat informasi penting di sini.
            </p>
          </AtomCard>

          <AtomCard as="article" className="sm:col-span-8">
            <h2 className="mb-3 text-base font-semibold text-defaultBlack">
              Curah Hujan
            </h2>
            <div className="w-full overflow-hidden">
              <BarsDataset />
            </div>
          </AtomCard>
        </div>
      </section>
    </MainLayout>
  );
}

export default PageDashboard;
