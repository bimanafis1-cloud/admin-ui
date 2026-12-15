import { useCounterContext } from "../context/counterContext.jsx";

function GreatGrandChild() {
  const { count } = useCounterContext();

  return (
    <section className="mt-4 rounded-md border border-primary/30 bg-white p-4">
      <p className="text-sm font-semibold text-defaultBlack">GreatGrandChild</p>
      <p className="mt-1 text-sm text-secondary">
        Nilai <code>count</code> yang diterima:
      </p>
      <p className="mt-2 text-xl font-bold text-primary">{count}</p>
    </section>
  );
}

export default GreatGrandChild;