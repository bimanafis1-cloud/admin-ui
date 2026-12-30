import PropTypes from "prop-types";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";

function Notification({ open, message, severity, onClose }) {
  const isProblem = severity === "error" || severity === "warning";

  function handleClose(event, reason) {
    if (reason !== "clickaway") {
      onClose();
    }
  }

  return (
    <Snackbar
      anchorOrigin={{ horizontal: "center", vertical: "top" }}
      autoHideDuration={6000}
      onClose={handleClose}
      open={open}
    >
      <Alert
        data-cy="auth-notification"
        onClose={onClose}
        role={isProblem ? "alert" : "status"}
        severity={severity}
        sx={{ width: "100%" }}
        variant="filled"
      >
        {message}
      </Alert>
    </Snackbar>
  );
}

Notification.propTypes = {
  open: PropTypes.bool.isRequired,
  message: PropTypes.string.isRequired,
  severity: PropTypes.oneOf(["success", "info", "warning", "error"]).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Notification;
