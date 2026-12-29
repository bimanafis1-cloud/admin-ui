import "./App.css";
import { createBrowserRouter, Link, RouterProvider, useLocation } from "react-router-dom";
import RouteErrorPage from "./pages/error.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import SignInPage from "./pages/signIn.jsx";
import SignUpPage from "./pages/signUp.jsx";
import Parent from "./Latihan/Parent.jsx";

function HomePage() {
  const location = useLocation();

  return (
    <main className="flex min-h-screen items-center justify-center bg-special-mainBg px-4">
      <div className="rounded-xl border border-gray-05 bg-white p-8 text-center shadow-sm">
        <h1 className="mb-6 text-2xl font-bold text-primary">Authentication</h1>
        {location.state?.feedback && (
          <p className="mb-4 rounded-md bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
            {location.state.feedback}
          </p>
        )}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            className="rounded-md bg-primary px-8 py-3 text-sm font-medium text-white"
            to="/login"
          >
            Login
          </Link>
          <Link
            className="rounded-md border border-primary px-8 py-3 text-sm font-medium text-primary"
            to="/register"
          >
            Register
          </Link>
          <Link
            className="rounded-md border border-gray-05 px-8 py-3 text-sm font-medium text-defaultBlack transition-colors hover:bg-gray-06"
            to="/latihan/prop-drilling"
          >
            Prop Drilling
          </Link>
        </div>
      </div>
    </main>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <RouteErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "login",
        element: <SignInPage />,
      },
      {
        path: "register",
        element: <SignUpPage />,
      },
      {
        path: "latihan/prop-drilling",
        element: <Parent />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
