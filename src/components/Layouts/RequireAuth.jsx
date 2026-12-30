import PropTypes from "prop-types";
import CircularProgress from "@mui/material/CircularProgress";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/authContext.jsx";

function RequireAuth({ children }) {
  const { user, loading, isConfigured } = useAuth();
  const location = useLocation();

  if (!isConfigured) {
    return import.meta.env.DEV ? children : <Navigate replace to="/login" />;
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center gap-3" role="status">
        <CircularProgress aria-hidden="true" size={24} />
        Memeriksa sesi...
      </main>
    );
  }

  if (!user) {
    return <Navigate replace state={{ from: location }} to="/login" />;
  }

  return children;
}

RequireAuth.propTypes = {
  children: PropTypes.node.isRequired,
};

export default RequireAuth;