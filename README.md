# Playwright TypeScript E-Commerce QE Suite

An end-to-end, API, and performance test automation framework built with **Playwright** and **TypeScript**, targeting [Automation Exercise](https://automationexercise.com/). Designed to demonstrate scalable Quality Engineering architecture, hybrid API/UI test state management, and automated CI/CD reporting.

## Live Test Report
View the latest automated test execution report deployed via GitHub Actions:
**[Live Playwright HTML Report](https://<YOUR_GITHUB_USERNAME>.github.io/playwright-ecommerce-qe-suite/)**

---

## Architecture & Engineering Highlights

- **Page Object Model (POM) & Custom Fixtures:** Encapsulates UI selectors and page interactions for clean, maintainable test specs.
- **Hybrid API + UI State Management:** Eliminates slow UI registration steps and flaky shared test accounts by provisioning test users via `POST /api/createAccount` before tests and tearing them down via `DELETE /api/deleteAccount` afterward.
- **Semantic & Resilient Locators:** Prioritizes user-facing locators (`getByRole`, `getByPlaceholder`, `getByText`) over brittle XPath/CSS chains.
- **Multi-Layer Coverage:**
  - **E2E UI Flows:** Authentication, product search, cart management, and checkout validation.
  - **REST API Testing:** HTTP status and nested JSON payload/schema validation.
  - **Data-Driven Negative Testing:** Parameterized edge-case and security payload checks (`test-data/users.json`).
  - **Performance Smoke Testing:** Lightweight **k6** load test enforcing P95 latency and error-rate thresholds.
- **CI/CD Pipeline:** Automated execution on every push/PR via **GitHub Actions**, automatically deploying the HTML report (with traces/screenshots on failure) to **GitHub Pages**.

---

## Project Structure

```text
playwright-ecommerce-qe-suite/
├── .github/workflows/playwright.yml   # CI/CD pipeline & GitHub Pages deployment
├── fixtures/test-fixtures.ts          # Custom Playwright test fixtures
├── pages/
│   ├── LoginPage.ts                   # Authentication page interactions
│   └── ProductsPage.ts                # Search, cart, and checkout actions
├── performance/
│   └── products-load.k6.js            # k6 API load & threshold verification
├── test-data/
│   └── users.json                     # Data-driven negative test payloads
├── tests/
│   ├── api/products.api.spec.ts       # REST API schema & status checks
│   ├── e2e/auth-hybrid.spec.ts        # API-seeded login & cleanup flow
│   ├── e2e/checkout.spec.ts           # Full search-to-order E2E flow
│   └── negative/auth.neg.spec.ts      # Parameterized negative login tests
└── playwright.config.ts               # Browser, timeout, trace, and reporter config
