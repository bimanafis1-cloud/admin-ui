import GreatGrandChild from "./GreatGrandChild.jsx";

function GrandChild() {
  return (
    <section className="mt-4 rounded-lg border border-gray-05 bg-gray-06 p-4">
      <p className="text-sm font-semibold text-defaultBlack">GrandChild</p>
      <p className="mt-1 text-sm text-secondary">
        GrandChild juga tidak membutuhkan props untuk <code>count</code>.
      </p>
      <GreatGrandChild />
    </section>
  );
}

export default GrandChild;