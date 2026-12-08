import AtomCard from "../../Latihan/atoms/AtomCard.jsx";

function CardBalance() {
  return (
    <AtomCard as="article" className="overflow-hidden border-0 bg-primary p-6 text-white lg:col-span-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/75">Total saldo</p>
          <p className="mt-3 text-3xl font-semibold">Rp 24.500.000</p>
        </div>
        <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl">Rp</span>
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-4 text-sm">
        <span className="text-white/75">Pemasukan bulan ini</span>
        <span className="font-semibold">+ Rp 12.500.000</span>
      </div>
    </AtomCard>
  );
}

export default CardBalance;