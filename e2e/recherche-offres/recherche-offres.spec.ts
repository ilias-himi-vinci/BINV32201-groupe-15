import { expect, test, type Page } from "@playwright/test";

const student = {
  kind: "STUDENT",
  id: 15,
  firstName: "Lucas",
  lastName: "Dupont",
  email: "lucas.dupont@example.test",
  roles: [],
  companies: [],
};

const offers = [
  {
    id: 1,
    title: "Application React de gestion de flotte",
    companyShortName: "NOVA",
    academicYear: "2026-2027",
    period: "P1",
    status: "PUBLISHED",
  },
  {
    id: 2,
    title: "API REST de facturation",
    companyShortName: "NOVA",
    academicYear: "2026-2027",
    period: "P1",
    status: "PUBLISHED",
  },
  {
    id: 3,
    title: "Tableau de bord de qualité des données",
    companyShortName: "NOVA",
    academicYear: "2026-2027",
    period: "P2",
    status: "PUBLISHED",
  },
  {
    id: 4,
    title: "Assistant conversationnel interne",
    companyShortName: "NOVA",
    academicYear: "2026-2027",
    period: "P2",
    status: "PUBLISHED",
  },
  {
    id: 5,
    title: "Refonte du portail client",
    companyShortName: "NOVA",
    academicYear: "2026-2027",
    period: "P1",
    status: "SUBMITTED",
  },
  {
    id: 6,
    title: "Automatisation des tests de bout en bout",
    companyShortName: "NOVA",
    academicYear: "2026-2027",
    period: "P1",
    status: "PENDING",
  },
  {
    id: 7,
    title: "Migration d'une application vers le cloud",
    companyShortName: "NOVA",
    academicYear: "2026-2027",
    period: "P2",
    status: "ASSIGNED",
  },
  {
    id: 8,
    title: "Outil de planification des consultants",
    companyShortName: "NOVA",
    academicYear: "2026-2027",
    period: "OTHER",
    status: "SUBMITTED",
  },
];

const stubStudentAndOffers = async (page: Page) => {
  await page.route("**/api/auth/demo-users", (route) =>
    route.fulfill({ json: [student] }),
  );
  await page.route("**/api/auth/demo-login", (route) =>
    route.fulfill({ json: { token: "e2e-student-token", user: student } }),
  );
  await page.route("**/api/offers**", (route) => {
    const url = new URL(route.request().url());
    const query = url.searchParams.get("q")?.trim().toLowerCase() ?? "";
    const visibleOffers = offers.filter(
      (offer) =>
        offer.status === "PUBLISHED" &&
        offer.title.toLowerCase().includes(query),
    );
    return route.fulfill({ json: visibleOffers });
  });

  await page.goto("/");
  await page.getByRole("button", { name: "Lucas Dupont", exact: true }).click();
  await page.getByRole("link", { name: "Offres", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Offres de stage" })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Période" })).toHaveValue("");
};

const waitForSearchRequest = (page: Page, query: string) =>
  page.waitForResponse((response) => {
    const url = new URL(response.url());
    return url.pathname === "/api/offers" && url.searchParams.get("q") === query;
  });

test("Scénario 1 — recherche avec résultat et offres non publiées masquées", async ({ page }) => {
  await stubStudentAndOffers(page);

  const searchRequest = waitForSearchRequest(page, "APPLICATION");
  await page.getByRole("searchbox", { name: "Rechercher par titre" }).fill(" APPLICATION ");
  await searchRequest;

  const resultRows = page.locator("tbody tr");
  await expect(resultRows).toHaveCount(1);
  await expect(
    page.getByRole("cell", { name: "Application React de gestion de flotte", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("1 offre", { exact: true })).toBeVisible();

  for (const offer of offers.slice(1)) {
    await expect(page.getByRole("cell", { name: offer.title, exact: true })).toHaveCount(0);
  }
});

test("Scénario 2 — recherche sans résultat affiche l'état vide", async ({ page }) => {
  await stubStudentAndOffers(page);

  const searchRequest = waitForSearchRequest(page, "inexistant");
  await page.getByRole("searchbox", { name: "Rechercher par titre" }).fill("inexistant");
  await searchRequest;

  await expect(page.locator("tbody tr")).toHaveCount(0);
  await expect(
    page.getByText("Aucune offre ne correspond à la recherche.", { exact: true }),
  ).toBeVisible();
  for (const offer of offers) {
    await expect(page.getByRole("cell", { name: offer.title, exact: true })).toHaveCount(0);
  }
});
