import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PageDashboard from "./Latihan/pages/PageDashboard.jsx";
import RouteErrorPage from "./pages/error.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import SignInPage from "./pages/signIn.jsx";
import SignUpPage from "./pages/signUp.jsx";
import Parent from "./Latihan/Parent.jsx";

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
      {
        path: "latihan/prop-drilling",
        element: <Parent />,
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
