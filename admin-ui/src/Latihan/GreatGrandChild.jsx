import PropTypes from "prop-types";

function GreatGrandChild({ count }) {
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

GreatGrandChild.propTypes = {
  count: PropTypes.number.isRequired,
};

export default GreatGrandChild;