import { createContext, useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { firebaseAuth, isFirebaseConfigured } from "../services/firebase.js";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!firebaseAuth) {
      setLoading(false);
      return undefined;
    }

    return onAuthStateChanged(
      firebaseAuth,
      (currentUser) => {
        setUser(currentUser);
        setLoading(false);
      },
      () => {
        setUser(null);
        setLoading(false);
      },
    );
  }, []);

  async function login(email, password, rememberMe) {
    if (!firebaseAuth) {
      throw new Error("Firebase belum dikonfigurasi untuk aplikasi ini.");
    }

    await setPersistence(
      firebaseAuth,
      rememberMe ? browserLocalPersistence : browserSessionPersistence,
    );
    const credential = await signInWithEmailAndPassword(firebaseAuth, email, password);
    return credential.user;
  }

  async function register(email, password, displayName) {
    if (!firebaseAuth) {
      throw new Error("Firebase belum dikonfigurasi untuk aplikasi ini.");
    }

    const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
    await updateProfile(credential.user, { displayName });
    return credential.user;
  }

  async function resetPassword(email) {
    if (!firebaseAuth) {
      throw new Error("Firebase belum dikonfigurasi untuk aplikasi ini.");
    }

    await sendPasswordResetEmail(firebaseAuth, email);
  }

  async function logout() {
    if (firebaseAuth) {
      await signOut(firebaseAuth);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isConfigured: isFirebaseConfigured,
        login,
        register,
        resetPassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider");
  }

  return context;
}

export function getAuthErrorMessage(error) {
  switch (error?.code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Email atau password tidak cocok.";
    case "auth/email-already-in-use":
      return "Email ini sudah terdaftar. Silakan login.";
    case "auth/weak-password":
      return "Password belum memenuhi kebijakan keamanan Firebase.";
    case "auth/too-many-requests":
      return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";
    case "auth/network-request-failed":
      return "Koneksi ke Firebase gagal. Periksa jaringan lalu coba lagi.";
    default:
      return error instanceof Error ? error.message : "Permintaan autentikasi gagal.";
  }
}