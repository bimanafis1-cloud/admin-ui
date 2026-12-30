import PropTypes from "prop-types";
import CircularProgress from "@mui/material/CircularProgress";

function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  loading = false,
  disabled = false,
  ...props
}) {
  const variants = {
    primary: "bg-primary text-white hover:bg-teal-700 hover:shadow-md",
    secondary: "border border-gray-05 bg-white text-defaultBlack hover:border-gray-02 hover:bg-gray-06",
  };

  return (
    <button
      type={type}
      className={`flex w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all duration-200 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variants[variant] ?? variants.primary} ${className}`}
      {...props}
      aria-busy={loading}
      disabled={disabled || loading}
    >
      {loading && <CircularProgress aria-hidden="true" color="inherit" size={16} />}
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  variant: PropTypes.oneOf(["primary", "secondary"]),
  className: PropTypes.string,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
};

export default Button;
