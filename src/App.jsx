import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PageDashboard from "./Latihan/pages/PageDashboard.jsx";
import RouteErrorPage from "./pages/error.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import SignInPage from "./pages/signIn.jsx";
import SignUpPage from "./pages/signUp.jsx";
import Parent from "./Latihan/Parent.jsx";
import PostsPage from "./Latihan/pages/PostsPage.jsx";
import PostDetailPage from "./Latihan/pages/PostDetailPage.jsx";
import RequireAuth from "./components/Layouts/RequireAuth.jsx";
import {
  BalancesPage,
  BillsPage,
  ExpensesPage,
  GoalsPage,
  SettingsPage,
  TransactionsPage,
} from "./pages/FinancePages.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <RouteErrorPage />,
    children: [
      {
        index: true,
        element: <RequireAuth><PageDashboard /></RequireAuth>,
      },
      {
        path: "dashboard",
        element: <RequireAuth><PageDashboard /></RequireAuth>,
      },
      { path: "balances", element: <RequireAuth><BalancesPage /></RequireAuth> },
      { path: "transactions", element: <RequireAuth><TransactionsPage /></RequireAuth> },
      { path: "bills", element: <RequireAuth><BillsPage /></RequireAuth> },
      { path: "expenses", element: <RequireAuth><ExpensesPage /></RequireAuth> },
      { path: "goals", element: <RequireAuth><GoalsPage /></RequireAuth> },
      { path: "settings", element: <RequireAuth><SettingsPage /></RequireAuth> },
      {
        path: "latihan/prop-drilling",
        element: <Parent />,
      },
      {
        path: "posts",
        element: <PostsPage />,
      },
      {
        path: "posts/:postId",
        element: <PostDetailPage />,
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
