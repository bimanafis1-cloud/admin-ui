import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import Button from "../Elements/Button.jsx";
import CheckBox from "../Elements/CheckBox.jsx";
import LabeledInput from "../Elements/LabeledInput.jsx";
import Notification from "../Elements/Notification.jsx";
import { getAuthErrorMessage, useAuth } from "../../context/authContext.jsx";

const signUpSchema = Yup.object({
  username: Yup.string()
    .min(3, "Username minimal 3 karakter.")
    .required("Username wajib diisi."),
  email: Yup.string()
    .email("Masukkan alamat email yang valid.")
    .required("Email wajib diisi."),
  password: Yup.string()
    .min(6, "Password minimal 6 karakter.")
    .required("Password wajib diisi."),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Konfirmasi password belum cocok.")
    .required("Konfirmasi password wajib diisi."),
  acceptedTerms: Yup.boolean().oneOf([true], "Persetujuan wajib dicentang."),
});

function FormSignUp() {
  const navigate = useNavigate();
  const { isConfigured, register } = useAuth();
  const [notice, setNotice] = useState({ open: false, message: "", severity: "info" });

  function showNotice(message, severity) {
    setNotice({ open: true, message, severity });
  }

  function closeNotice() {
    setNotice((current) => ({ ...current, open: false }));
  }

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptedTerms: false,
    },
    validationSchema: signUpSchema,
    onSubmit: async (values) => {
      closeNotice();
      if (!isConfigured) {
        showNotice("Firebase belum dikonfigurasi. Pendaftaran belum dapat diproses.", "warning");
        return;
      }

      try {
        const user = await register(values.email, values.password, values.username);
        navigate("/", {
          state: { feedback: `Akun dibuat. Selamat datang, ${user.displayName || user.email}.` },
        });
      } catch (error) {
        showNotice(getAuthErrorMessage(error), "error");
      }
    },
  });

  function getFieldError(name) {
    return formik.errors[name] && (formik.touched[name] || formik.submitCount > 0)
      ? formik.errors[name]
      : "";
  }

  return (
    <form className="space-y-4" noValidate onSubmit={formik.handleSubmit}>
      <LabeledInput
        {...formik.getFieldProps("username")}
        aria-describedby={getFieldError("username") ? "username-error" : undefined}
        aria-invalid={Boolean(getFieldError("username"))}
        id="username"
        label="Username"
        placeholder="Masukkan username"
        autoComplete="username"
      />
      {getFieldError("username") && <p className="-mt-3 text-xs text-red-600" id="username-error" role="alert">{getFieldError("username")}</p>}
      <LabeledInput
        {...formik.getFieldProps("email")}
        aria-describedby={getFieldError("email") ? "signup-email-error" : undefined}
        aria-invalid={Boolean(getFieldError("email"))}
        id="email"
        label="Email"
        type="email"
        placeholder="nama@email.com"
        autoComplete="email"
      />
      {getFieldError("email") && <p className="-mt-3 text-xs text-red-600" id="signup-email-error" role="alert">{getFieldError("email")}</p>}
      <LabeledInput
        {...formik.getFieldProps("password")}
        aria-describedby={getFieldError("password") ? "signup-password-error" : undefined}
        aria-invalid={Boolean(getFieldError("password"))}
        id="password"
        label="Password"
        type="password"
        placeholder="Masukkan password"
        autoComplete="new-password"
      />
      {getFieldError("password") && <p className="-mt-3 text-xs text-red-600" id="signup-password-error" role="alert">{getFieldError("password")}</p>}
      <LabeledInput
        {...formik.getFieldProps("confirmPassword")}
        aria-describedby={getFieldError("confirmPassword") ? "confirm-password-error" : undefined}
        aria-invalid={Boolean(getFieldError("confirmPassword"))}
        id="confirmPassword"
        label="Konfirmasi password"
        type="password"
        placeholder="Ulangi password"
        autoComplete="new-password"
      />
      {getFieldError("confirmPassword") && <p className="-mt-3 text-xs text-red-600" id="confirm-password-error" role="alert">{getFieldError("confirmPassword")}</p>}
      <div>
        <CheckBox
          checked={formik.values.acceptedTerms}
          id="acceptedTerms"
          label="Saya menyetujui syarat dan ketentuan"
          onChange={formik.handleChange}
        />
        {getFieldError("acceptedTerms") && <p className="mt-1 text-xs text-red-600" id="acceptedTerms-error" role="alert">{getFieldError("acceptedTerms")}</p>}
      </div>
      <Button loading={formik.isSubmitting} type="submit">
        {formik.isSubmitting ? "Memproses..." : "Create Account"}
      </Button>

      <p className="text-center text-sm text-secondary">
        Sudah punya akun?{" "}
        <Link className="rounded-sm font-medium text-primary underline-offset-4 transition-all duration-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" to="/login">
          Sign In Here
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

export default FormSignUp;
