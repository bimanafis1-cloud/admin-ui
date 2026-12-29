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

const signInSchema = Yup.object({
  email: Yup.string()
    .email("Masukkan alamat email yang valid.")
    .required("Email wajib diisi."),
  password: Yup.string().required("Password wajib diisi."),
});

const demoAccount = {
  email: "demo@finebank.test",
  password: "DemoPass123!",
};

function FormSignIn() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const formik = useFormik({
    initialValues: { email: "", password: "", remember: false },
    validationSchema: signInSchema,
    onSubmit: async (values, helpers) => {
      helpers.setStatus(undefined);
      await new Promise((resolve) => setTimeout(resolve, 250));

      if (values.email !== demoAccount.email || values.password !== demoAccount.password) {
        helpers.setStatus({
          severity: "error",
          message: "Email atau password demo tidak cocok.",
        });
        return;
      }

      const storage = values.remember ? localStorage : sessionStorage;
      storage.setItem("isLoggedIn", "true");
      storage.setItem("currentUsername", values.email);
      navigate("/", { state: { feedback: "Selamat datang di Finebank.io." } });
    },
  });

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
          className="absolute right-1 top-7"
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

      {formik.status?.message && (
        <Alert severity={formik.status.severity} role="alert">
          {formik.status.message}
        </Alert>
      )}
      {notice && <Alert role="status" severity="info">{notice}</Alert>}

      <div className="flex items-center justify-between">
        <CheckBox
          checked={formik.values.remember}
          id="remember"
          label="Ingat saya"
          onChange={formik.handleChange}
        />
        <button
          className="text-sm font-medium text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          onClick={() => setNotice("Reset password belum tersedia karena layanan akun belum tersambung.")}
          type="button"
        >
          Lupa password?
        </button>
      </div>

      <Button disabled={formik.isSubmitting} type="submit">
        {formik.isSubmitting ? "Memeriksa..." : "Login"}
      </Button>

      <Button
        onClick={() => setNotice("Google sign-in belum diaktifkan untuk akun demo.")}
        type="button"
        variant="secondary"
      >
        Lanjutkan dengan Google
      </Button>

      <p className="text-center text-sm text-secondary">
        Belum punya akun?{" "}
        <Link className="font-medium text-primary hover:underline" to="/register">
          Create an account
        </Link>
      </p>
    </form>
  );
}

export default FormSignIn;
