import PropTypes from "prop-types";
import GrandChild from "./GrandChild.jsx";

function Child({ count }) {
  return (
    <section className="mt-4 rounded-lg border border-gray-05 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-defaultBlack">Child</p>
      <p className="mt-1 text-sm text-secondary">
        Child menerima <code>count</code> dari Parent, lalu meneruskannya.
      </p>
      <GrandChild count={count} />
    </section>
  );
}

Child.propTypes = {
  count: PropTypes.number.isRequired,
};

export default Child;