import PropTypes from "prop-types";
import GreatGrandChild from "./GreatGrandChild.jsx";

function GrandChild({ count }) {
  return (
    <section className="mt-4 rounded-lg border border-gray-05 bg-gray-06 p-4">
      <p className="text-sm font-semibold text-defaultBlack">GrandChild</p>
      <p className="mt-1 text-sm text-secondary">
        GrandChild meneruskan <code>count</code> ke GreatGrandChild.
      </p>
      <GreatGrandChild count={count} />
    </section>
  );
}

GrandChild.propTypes = {
  count: PropTypes.number.isRequired,
};

export default GrandChild;