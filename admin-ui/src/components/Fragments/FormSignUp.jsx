import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../Elements/Button.jsx";
import CheckBox from "../Elements/CheckBox.jsx";
import LabeledInput from "../Elements/LabeledInput.jsx";

function FormSignUp() {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    if (!formData.get("terms")) {
      setError("Persetujuan syarat dan ketentuan wajib dicentang.");
      return;
    }

    setError("");
    setNotice("Form valid. Pembuatan akun belum aktif karena layanan autentikasi belum tersambung.");
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <LabeledInput
        id="username"
        label="Username"
        placeholder="Masukkan username"
        autoComplete="username"
      />
      <LabeledInput
        id="email"
        label="Email"
        type="email"
        placeholder="nama@email.com"
        autoComplete="email"
      />
      <LabeledInput
        id="password"
        label="Password"
        type="password"
        placeholder="Masukkan password"
        autoComplete="new-password"
      />

      {error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className="rounded-md bg-blue-50 px-3 py-2 text-sm text-blue-800" role="status">
          {notice}
        </p>
      )}

      <CheckBox
        id="terms"
        name="terms"
        label="Saya menyetujui syarat dan ketentuan"
      />
      <Button type="submit">Create Account</Button>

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
