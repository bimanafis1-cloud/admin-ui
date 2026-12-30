import PropTypes from "prop-types";
import { useState } from "react";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import TrackChangesOutlinedIcon from "@mui/icons-material/TrackChangesOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/authContext.jsx";
import { useThemeContext } from "../../context/themeContext.jsx";

const navigationItems = [
  { label: "Overview", to: "/", icon: <DashboardOutlinedIcon aria-hidden="true" /> },
  { label: "Balances", to: "/balances", icon: <AccountBalanceWalletOutlinedIcon aria-hidden="true" /> },
  { label: "Transaction", to: "/transactions", icon: <SwapHorizOutlinedIcon aria-hidden="true" /> },
  { label: "Bills", to: "/bills", icon: <ReceiptLongOutlinedIcon aria-hidden="true" /> },
  { label: "Expenses", to: "/expenses", icon: <PaymentsOutlinedIcon aria-hidden="true" /> },
  { label: "Goals", to: "/goals", icon: <TrackChangesOutlinedIcon aria-hidden="true" /> },
  { label: "Settings", to: "/settings", icon: <SettingsOutlinedIcon aria-hidden="true" /> },
];

function MainLayout({ children }) {
  const { user, logout } = useAuth();
  const { theme, setTheme, themes } = useThemeContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [feedback, setFeedback] = useState(location.state?.feedback || "");
  const profileName = user?.displayName || "Bima Nafis Lazuardi";
  const profileInitials = profileName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  function handleSearch(event) {
    event.preventDefault();
    const query = searchTerm.trim();
    navigate(query ? `/transactions?q=${encodeURIComponent(query)}` : "/transactions");
    setSearchTerm("");
  }

  return (
    <div className={`flex min-h-screen bg-special-mainBg ${theme.name}`}>
      <aside className="flex w-16 shrink-0 flex-col justify-between bg-black px-2 py-4 text-white sm:w-48 sm:px-3 sm:py-6">
        <div>
          <Link
            aria-label="Finebank.io, buka overview"
            className="mb-8 flex h-10 items-center justify-center rounded-md text-lg font-bold sm:justify-start sm:px-3 sm:text-xl"
            to="/"
          >
            <span aria-hidden="true" className="font-bold text-primary sm:hidden">
              F
            </span>
            <span className="hidden whitespace-nowrap sm:inline">
              <span className="text-white">FINE</span><span className="text-primary">bank.IO</span>
            </span>
          </Link>
          <nav aria-label="Navigasi utama" className="space-y-2">
            {navigationItems.map(({ icon, label, to }) => (
              <NavLink
                aria-label={label}
                className={({ isActive }) =>
                  `flex min-h-11 items-center justify-center gap-3 rounded-md px-3 text-sm transition-colors sm:justify-start ${
                    isActive
                      ? "bg-primary text-white"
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
        </div>

        <div className="space-y-3">
          <div className="border-t border-white/10 px-2 pt-3">
            <p className="mb-2 hidden text-xs font-medium text-white/70 sm:block">Themes</p>
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {themes.map((themeOption) => (
                <button
                  aria-label={`Gunakan tema ${themeOption.name}`}
                  className={`${themeOption.bgcolor} h-6 w-6 rounded-md border-2 transition-transform hover:scale-110 ${theme.name === themeOption.name ? "border-white" : "border-white/30"}`}
                  key={themeOption.name}
                  onClick={() => setTheme(themeOption)}
                  title={themeOption.name}
                  type="button"
                />
              ))}
            </div>
          </div>
          <Link
            aria-label="Logout"
            className="flex min-h-11 items-center justify-center gap-3 rounded-md px-3 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:justify-start"
            title="Logout"
            onClick={async (event) => {
              event.preventDefault();
              await logout();
              navigate("/login", { replace: true });
            }}
            to="/login"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H10m5-4 4-4-4-4m4 4H9"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
              />
            </svg>
            <span className="hidden sm:inline">Logout</span>
          </Link>
          <div
            aria-label={`Pengguna: ${profileName}`}
            className="flex min-h-12 items-center justify-center gap-3 rounded-md border-t border-white/10 pt-3 sm:justify-start sm:px-2"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white"
              >
                {profileInitials}
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate text-sm font-medium text-white">
                {profileName}
              </span>
              <span className="block text-xs text-white/60">
                {user?.email || "Personal account"}
              </span>
            </span>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-05 bg-white px-4 sm:h-20 sm:px-6">
          <div>
            <p className="text-sm font-semibold text-defaultBlack">{profileName}</p>
            <p className="text-xs text-secondary">
              {new Intl.DateTimeFormat("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }).format(new Date())}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              aria-label="Notifikasi"
              className="flex h-10 w-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-gray-06 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              type="button"
            >
              <NotificationsNoneIcon aria-hidden="true" fontSize="small" />
            </button>
            <form className="hidden md:flex" onSubmit={handleSearch} role="search">
              <label className="sr-only" htmlFor="global-transaction-search">
                Cari transaksi
              </label>
              <input
                className="h-9 w-44 rounded-md border border-gray-05 bg-gray-06 px-3 text-sm outline-none focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20 lg:w-56"
                id="global-transaction-search"
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Cari transaksi"
                type="search"
                value={searchTerm}
              />
              <button
                aria-label="Cari"
                className="ml-1 flex h-9 w-9 items-center justify-center rounded-md text-secondary hover:bg-gray-06"
                type="submit"
              >
                <SearchOutlinedIcon aria-hidden="true" fontSize="small" />
              </button>
            </form>
          </div>
        </header>
        <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
      </div>
      <Snackbar
        anchorOrigin={{ horizontal: "right", vertical: "top" }}
        autoHideDuration={4000}
        onClose={() => setFeedback("")}
        open={Boolean(feedback)}
      >
        <Alert onClose={() => setFeedback("")} role="status" severity="success">
          {feedback}
        </Alert>
      </Snackbar>
    </div>
  );
}

MainLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default MainLayout;
