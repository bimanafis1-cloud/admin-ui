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
        element: <PageDashboard />,
      },
      {
        path: "dashboard",
        element: <PageDashboard />,
      },
      { path: "balances", element: <BalancesPage /> },
      { path: "transactions", element: <TransactionsPage /> },
      { path: "bills", element: <BillsPage /> },
      { path: "expenses", element: <ExpensesPage /> },
      { path: "goals", element: <GoalsPage /> },
      { path: "settings", element: <SettingsPage /> },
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
