import { defineConfig } from "cypress";
import process from "node:process";
import { loadEnv } from "vite";

const viteEnv = loadEnv("development", process.cwd(), "VITE_");
const firebaseConfigured = [
  viteEnv.VITE_FIREBASE_API_KEY,
  viteEnv.VITE_FIREBASE_AUTH_DOMAIN,
  viteEnv.VITE_FIREBASE_PROJECT_ID,
  viteEnv.VITE_FIREBASE_APP_ID,
].every(Boolean);
const firebaseTestEmail = process.env.CYPRESS_FIREBASE_TEST_EMAIL || "";
const firebaseTestPassword = process.env.CYPRESS_FIREBASE_TEST_PASSWORD || "";

export default defineConfig({
  expose: {
    firebaseConfigured,
    hasFirebaseTestUser: Boolean(firebaseTestEmail && firebaseTestPassword),
  },
  env: {
    firebaseTestEmail,
    firebaseTestPassword,
  },
  e2e: {
    baseUrl: "http://127.0.0.1:5173",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: false,
    viewportWidth: 1280,
    viewportHeight: 900,
  },
});