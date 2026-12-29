describe("Finebank sign-in and navigation", () => {
  it("toggles password visibility and explains unavailable auth actions", () => {
    cy.visit("/login");
    cy.get("#password").should("have.attr", "type", "password");
    cy.get("[aria-label='Tampilkan password']").click();
    cy.get("#password").should("have.attr", "type", "text");
    cy.get("[aria-label='Sembunyikan password']").click();
    cy.get("#password").should("have.attr", "type", "password");

    cy.contains("button", "Lupa password?").click();
    cy.get("[role='status']").should("contain.text", "belum tersedia");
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
    cy.get("#email").type("demo@finebank.test");
    cy.get("#password").type("wrong-password");
    cy.get("button[type='submit']").click();

    cy.get("[role='alert']").should(
      "contain.text",
      "Email atau password demo tidak cocok.",
    );
  });

  it("signs in with the non-personal demo account", () => {
    cy.visit("/login");
    cy.get("#email").type("demo@finebank.test");
    cy.get("#password").type("DemoPass123!");
    cy.get("button[type='submit']").click();

    cy.location("pathname").should("eq", "/");
    cy.get("nav[aria-label='Navigasi utama']").should("be.visible");
    cy.get("header").should("contain.text", "John Doe");
    cy.get("[role='status']").should("contain.text", "Selamat datang");
  });

  it("opens a finance section from the dashboard navigation", () => {
    cy.visit("/");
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

    cy.get("[role='status']").should(
      "contain.text",
      "Pembuatan akun belum aktif",
    );
    cy.window().its("localStorage.registeredAccount").should("be.undefined");
  });
});