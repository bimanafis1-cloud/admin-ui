import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../Elements/Button.jsx";
import CheckBox from "../Elements/CheckBox.jsx";
import LabeledInput from "../Elements/LabeledInput.jsx";

function FormSignIn() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const username = formData.get("username").trim();
    const password = formData.get("password");

    const isDemoAccount =
      username === "demo@finebank.test" && password === "DemoPass123!";

    if (!isDemoAccount) {
      setError("Username atau password salah.");
      return;
    }

    navigate("/", { state: { feedback: "Login demo berhasil." } });
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <LabeledInput
        id="username"
        label="Username"
        placeholder="Masukkan username"
        autoComplete="username"
      />
      <LabeledInput
        id="password"
        label="Password"
        type="password"
        placeholder="Masukkan password"
        autoComplete="current-password"
      />

      {error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <div className="flex items-center justify-between">
        <CheckBox id="remember" label="Remember me" />
        <a className="text-sm font-medium text-primary hover:underline" href="#forgot-password">
          Forgot password?
        </a>
      </div>

      <Button type="submit">Login</Button>

      <Button type="button" variant="secondary">
        Continue with Google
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
