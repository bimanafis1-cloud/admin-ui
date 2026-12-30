import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Button from "../Elements/Button.jsx";
import CheckBox from "../Elements/CheckBox.jsx";
import LabeledInput from "../Elements/LabeledInput.jsx";
import Notification from "../Elements/Notification.jsx";
import CircularProgress from "@mui/material/CircularProgress";
import { getAuthErrorMessage, useAuth } from "../../context/authContext.jsx";

const signInSchema = Yup.object({
  email: Yup.string()
    .email("Masukkan alamat email yang valid.")
    .required("Email wajib diisi."),
  password: Yup.string().required("Password wajib diisi."),
});

function FormSignIn() {
  const navigate = useNavigate();
  const { isConfigured, login, resetPassword } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState({ open: false, message: "", severity: "info" });
  const [isResetting, setIsResetting] = useState(false);

  function showNotice(message, severity) {
    setNotice({ open: true, message, severity });
  }

  function closeNotice() {
    setNotice((current) => ({ ...current, open: false }));
  }

  const formik = useFormik({
    initialValues: { email: "", password: "", remember: false },
    validationSchema: signInSchema,
    onSubmit: async (values) => {
      closeNotice();
      if (!isConfigured) {
        showNotice(
          "Firebase belum dikonfigurasi. Tambahkan VITE_FIREBASE_* di environment aplikasi.",
          "warning",
        );
        return;
      }

      try {
        const user = await login(values.email.trim(), values.password, values.remember);
        const displayName = user.displayName || user.email;
        navigate("/", { state: { feedback: `Selamat datang, ${displayName}.` } });
      } catch (error) {
        showNotice(getAuthErrorMessage(error), "error");
      }
    },
  });

  async function handleResetPassword() {
    closeNotice();
    if (!isConfigured) {
      showNotice("Firebase belum dikonfigurasi untuk reset password.", "warning");
      return;
    }
    if (!formik.values.email || formik.errors.email) {
      formik.setFieldTouched("email", true);
      showNotice("Masukkan email yang valid untuk menerima tautan reset.", "info");
      return;
    }

    setIsResetting(true);
    try {
      await resetPassword(formik.values.email.trim());
      showNotice("Tautan reset password sudah dikirim ke email Anda.", "success");
    } catch (error) {
      showNotice(getAuthErrorMessage(error), "error");
    } finally {
      setIsResetting(false);
    }
  }

  function getFieldError(name) {
    return formik.errors[name] && (formik.touched[name] || formik.submitCount > 0)
      ? formik.errors[name]
      : "";
  }

  return (
    <form className="space-y-5" noValidate onSubmit={formik.handleSubmit}>
      <LabeledInput
        {...formik.getFieldProps("email")}
        aria-describedby={getFieldError("email") ? "email-error" : undefined}
        aria-invalid={Boolean(getFieldError("email"))}
        id="email"
        label="Email"
        type="email"
        placeholder="hello@example.com"
        autoComplete="email"
      />
      {getFieldError("email") && (
        <p className="-mt-4 text-xs text-red-600" id="email-error" role="alert">
          {getFieldError("email")}
        </p>
      )}

      <div className="relative">
        <LabeledInput
          {...formik.getFieldProps("password")}
          aria-describedby={getFieldError("password") ? "password-error" : undefined}
          aria-invalid={Boolean(getFieldError("password"))}
          className="pr-12"
          id="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="*************"
          autoComplete="current-password"
        />
        <IconButton
          aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
          className="!absolute right-1 top-7 transition-colors focus-visible:!ring-2 focus-visible:!ring-primary"
          onClick={() => setShowPassword((visible) => !visible)}
          size="small"
          type="button"
        >
          {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
        </IconButton>
      </div>
      {getFieldError("password") && (
        <p className="-mt-4 text-xs text-red-600" id="password-error" role="alert">
          {getFieldError("password")}
        </p>
      )}

      {!isConfigured && (
        <Alert role="status" severity="warning">
          Login belum aktif. Admin perlu mengisi konfigurasi Firebase di environment aplikasi.
        </Alert>
      )}
      <div className="flex items-center justify-between">
        <CheckBox
          checked={formik.values.remember}
          id="remember"
          label="Ingat saya"
          onChange={formik.handleChange}
        />
        <button
          className="flex items-center gap-2 rounded-sm text-sm font-medium text-primary underline-offset-4 transition-all duration-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
          disabled={isResetting}
          onClick={handleResetPassword}
          type="button"
        >
          {isResetting && <CircularProgress aria-hidden="true" color="inherit" size={14} />}
          Lupa password?
        </button>
      </div>

      <Button loading={formik.isSubmitting} type="submit">
        {formik.isSubmitting ? "Memeriksa..." : "Login"}
      </Button>

      <Button
        onClick={() => showNotice("Google sign-in belum diaktifkan.", "info")}
        type="button"
        variant="secondary"
      >
        Lanjutkan dengan Google
      </Button>

      <p className="text-center text-sm text-secondary">
        Belum punya akun?{" "}
        <Link className="rounded-sm font-medium text-primary underline-offset-4 transition-all duration-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" to="/register">
          Create an account
        </Link>
      </p>

      <Notification
        message={notice.message}
        onClose={closeNotice}
        open={notice.open}
        severity={notice.severity}
      />
    </form>
  );
}

export default FormSignIn;
