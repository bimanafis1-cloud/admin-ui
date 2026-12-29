import { useState } from "react";
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import Alert from "@mui/material/Alert";
import Button from "../Elements/Button.jsx";
import CheckBox from "../Elements/CheckBox.jsx";
import LabeledInput from "../Elements/LabeledInput.jsx";

const signUpSchema = Yup.object({
  username: Yup.string()
    .min(3, "Username minimal 3 karakter.")
    .required("Username wajib diisi."),
  email: Yup.string()
    .email("Masukkan alamat email yang valid.")
    .required("Email wajib diisi."),
  password: Yup.string()
    .min(8, "Password minimal 8 karakter.")
    .required("Password wajib diisi."),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Konfirmasi password belum cocok.")
    .required("Konfirmasi password wajib diisi."),
  acceptedTerms: Yup.boolean().oneOf([true], "Persetujuan wajib dicentang."),
});

function FormSignUp() {
  const [notice, setNotice] = useState("");
  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptedTerms: false,
    },
    validationSchema: signUpSchema,
    onSubmit: async () => {
      setNotice("Form valid. Pembuatan akun belum aktif karena layanan autentikasi belum tersambung.");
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
      {notice && <Alert severity="info" role="status">{notice}</Alert>}
      <Button disabled={formik.isSubmitting} type="submit">
        {formik.isSubmitting ? "Memproses..." : "Create Account"}
      </Button>

      <p className="text-center text-sm text-secondary">
        Sudah punya akun?{" "}
        <Link className="font-medium text-primary hover:underline" to="/login">
          Sign In Here
        </Link>
      </p>
    </form>
  );
}

export default FormSignUp;
