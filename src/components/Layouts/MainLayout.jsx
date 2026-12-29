import PropTypes from "prop-types";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import { Link, NavLink } from "react-router-dom";
import { useThemeContext } from "../../context/themeContext.jsx";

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
  {
    label: "React Context",
    to: "/latihan/prop-drilling",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 5v14m0-7h6m0 0V7m0 5v5m0-10h6m-6 10h6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
  {
    label: "Daftar Post",
    to: "/posts",
    icon: <ArticleOutlinedIcon aria-hidden="true" className="h-5 w-5 shrink-0" />,
  },
];

function MainLayout({ children }) {
  const { theme, setTheme, themes } = useThemeContext();

  return (
    <div className={`flex min-h-screen bg-special-mainBg ${theme.name}`}>
      <aside className="flex w-16 shrink-0 flex-col justify-between bg-black px-2 py-4 text-white sm:w-56 sm:px-4 sm:py-6">
        <div>
          <Link
            aria-label="Admin UI, buka dashboard"
            className="mb-8 flex h-10 items-center justify-center rounded-md text-lg font-bold tracking-wide sm:justify-start sm:px-3 sm:text-xl"
            to="/dashboard"
          >
            <span aria-hidden="true" className="sm:hidden">
              A
            </span>
            <span className="hidden sm:inline">ADMIN UI</span>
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
            aria-label="Pengguna: Admin User"
            className="flex min-h-12 items-center justify-center gap-3 rounded-md border-t border-white/10 pt-3 sm:justify-start sm:px-2"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white"
            >
              AU
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate text-sm font-medium text-white">
                Admin User
              </span>
              <span className="block text-xs text-white/60">Administrator</span>
            </span>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-05 bg-white px-4 sm:h-20 sm:px-6">
          <div>
            <p className="text-xs text-secondary">Halaman utama</p>
            <h1 className="text-base font-semibold text-defaultBlack sm:text-lg">
              Overview
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              aria-label="Notifikasi"
              className="flex h-10 w-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-gray-06 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              type="button"
            >
              <NotificationsNoneIcon aria-hidden="true" fontSize="small" />
            </button>
            <span className="hidden text-sm font-medium text-secondary sm:inline">
              Admin User
            </span>
          </div>
        </header>
        <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}

MainLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default MainLayout;
