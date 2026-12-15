import GrandChild from "./GrandChild.jsx";

function Child() {
  return (
    <section className="rounded-lg border border-gray-05 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-defaultBlack">Child</p>
      <p className="mt-1 text-sm text-secondary">
        Child tidak menerima atau meneruskan props untuk <code>count</code>.
      </p>
      <GrandChild />
    </section>
  );
}

export default Child;