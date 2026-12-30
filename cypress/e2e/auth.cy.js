/* global expect */
describe("Finebank sign-in and navigation", () => {
  const firebaseConfigured = Cypress.expose("firebaseConfigured");
  const hasFirebaseTestUser = Cypress.expose("hasFirebaseTestUser");

  it("toggles password visibility and explains unavailable auth actions", () => {
    cy.visit("/login");
    cy.get("#password").should("have.attr", "type", "password");
    cy.get("[aria-label='Tampilkan password']").click();
    cy.get("#password").should("have.attr", "type", "text");
    cy.get("[aria-label='Sembunyikan password']").click();
    cy.get("#password").should("have.attr", "type", "password");

    cy.contains("button", "Lupa password?").click();
    cy.get("[role='status']").should(
      "contain.text",
      firebaseConfigured ? "Masukkan email" : "Firebase",
    );
    cy.contains("button", "Lanjutkan dengan Google").click();
    cy.get("[role='status']").should("contain.text", "belum diaktifkan");
  });

  it("validates required sign-in fields", () => {
    cy.visit("/login");

    cy.get("#email")
      .should("be.visible")
      .and("have.attr", "placeholder", "hello@example.com");
    cy.get("#password")
      .should("be.visible")
      .and("have.attr", "placeholder", "*************");
    cy.get("button[type='submit']").click();

    cy.get("#email-error").should("contain.text", "Email wajib diisi.");
    cy.get("#password-error").should("contain.text", "Password wajib diisi.");
  });

  it("shows feedback for an invalid password", () => {
    cy.visit("/login");
    cy.get("#email").type("invalid@example.test");
    cy.get("#password").type("WrongPassword123!", { log: false });
    cy.get("button[type='submit']").click();

    if (firebaseConfigured) {
      cy.get("[role='alert']").should("contain.text", "Email atau password tidak cocok.");
    } else {
      cy.get("[role='alert']").should("contain.text", "Firebase belum dikonfigurasi.");
    }
  });

  if (firebaseConfigured && hasFirebaseTestUser) {
    it("signs in with an externally configured Firebase test account", () => {
      cy.env(["firebaseTestEmail", "firebaseTestPassword"]).then((credentials) => {
        cy.visit("/login");
        cy.get("#email").type(credentials.firebaseTestEmail, { log: false });
        cy.get("#password").type(credentials.firebaseTestPassword, { log: false });
        cy.get("button[type='submit']").click();

        cy.location("pathname").should("eq", "/");
        cy.get("nav[aria-label='Navigasi utama']").should("be.visible");
        cy.get("[role='status']").should("contain.text", "Selamat datang");
      });
    });
  }

  it("opens a finance section from the dashboard navigation", () => {
    if (firebaseConfigured && !hasFirebaseTestUser) {
      cy.visit("/balances");
      cy.location("pathname").should("eq", "/login");
      return;
    }

    if (firebaseConfigured) {
      cy.env(["firebaseTestEmail", "firebaseTestPassword"]).then((credentials) => {
        cy.visit("/login");
        cy.get("#email").type(credentials.firebaseTestEmail, { log: false });
        cy.get("#password").type(credentials.firebaseTestPassword, { log: false });
        cy.get("button[type='submit']").click();
      });
    } else {
      cy.visit("/");
    }

    cy.get("nav[aria-label='Navigasi utama']").contains("Balances").click();

    cy.location("pathname").should("eq", "/balances");
    cy.get("main").should("contain.text", "Rekening aktif");
  });

  it("validates registration without saving a password in the browser", () => {
    cy.visit("/register");
    cy.get("button[type='submit']").click();
    cy.get("#email").should("have.attr", "aria-invalid", "true");
    cy.get("#confirm-password-error").should("contain.text", "Konfirmasi password wajib diisi.");

    cy.get("#username").type("Finebank Tester");
    cy.get("#email").type("tester@example.test");
    cy.get("#password").type("TestPassword123!");
    cy.get("#confirmPassword").type("TestPassword123!");
    cy.get("#acceptedTerms").check();
    cy.get("button[type='submit']").click();

    if (!firebaseConfigured) {
      cy.get("[role='alert']").should("contain.text", "Firebase belum dikonfigurasi.");
    }
    cy.window()
      .its("localStorage")
      .invoke("getItem", "registeredAccount")
      .should("be.null");
  });

  it("login sukses dengan akun mahasiswa", () => {
    expect(firebaseConfigured, "VITE_FIREBASE_* sudah diisi di .env.local").to.equal(true);

    cy.env(["studentEmail", "studentPassword"]).then(({ studentEmail, studentPassword }) => {
      expect(Boolean(studentEmail && studentPassword), "cypress.env.json sudah diisi").to.equal(true);

      cy.visit("/login");
      cy.get("#email").type(studentEmail, { log: false });
      cy.get("#password").type(studentPassword, { log: false });
      cy.get("button[type='submit']").click();

      cy.location("pathname", { timeout: 15000 }).should("eq", "/");
      cy.get("nav[aria-label='Navigasi utama']").should("be.visible");
      cy.get("[role='status']").should("contain.text", "Selamat datang");
    });
  });
});
