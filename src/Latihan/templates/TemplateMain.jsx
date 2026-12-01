import PropTypes from "prop-types";
import { Link, NavLink } from "react-router-dom";

const navigationItems = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.75 4.5h6.5v6.5h-6.5V4.5Zm10 0h6.5v3.75h-6.5V4.5Zm0 7.25h6.5v7.75h-6.5v-7.75Zm-10 3h6.5v4.75h-6.5v-4.75Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
  {
    label: "Beranda",
    to: "/",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m3.75 10.25 8.25-6.5 8.25 6.5v9a1 1 0 0 1-1 1h-5.5v-6h-3.5v6h-5.5a1 1 0 0 1-1-1v-9Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
];

function TemplateMain({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-16 shrink-0 bg-black text-white sm:w-56">
        <Link
          aria-label="Admin UI, buka dashboard"
          className="flex h-16 items-center justify-center border-b border-white/10 text-lg font-bold tracking-wide sm:h-20 sm:text-2xl"
          to="/dashboard"
        >
          <span aria-hidden="true" className="sm:hidden">
            A
          </span>
          <span className="hidden sm:inline">ADMIN UI</span>
        </Link>
        <nav aria-label="Navigasi utama" className="space-y-2 p-2 sm:p-4">
          {navigationItems.map(({ icon, label, to }) => (
            <NavLink
              aria-label={label}
              className={({ isActive }) =>
                `flex min-h-11 items-center justify-center gap-3 rounded-md px-3 text-sm transition-colors sm:justify-start ${
                  isActive
                    ? "bg-white/15 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`
              }
              key={to}
              title={label}
              to={to}
            >
              {icon}
              <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 flex-1 bg-gray-100 p-4 sm:p-6">{children}</main>
    </div>
  );
}

TemplateMain.propTypes = {
  children: PropTypes.node.isRequired,
};

export default TemplateMain;
