import {test, expect} from "@playwright/test";

test.describe("Home page with no auth", () => {
    test.beforeEach(async ({page}) => {
        await page.goto("https://practicesoftwaretesting.com/");
    })

    test("visual test", async({page}) => {
        await page.waitForLoadState("networkidle");
        await expect(page).toHaveScreenshot("home-page-no-auth.png");
    })

    test("check sign in", async({page}) => {
        await expect(page.getByTestId("nav-sign-in")).toHaveText("Sign in");
    })

    test("validate page title", async({page}) => {
        await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");
    })

    test("grid loads with 9 items", async({page}) => {
        const productGrid = page.locator(".col-md-9");
        await expect(productGrid.getByRole("link")).toHaveCount(9);
    })

    test("search for Thor Hammer", async({page}) => {
        const productGrid = page.locator(".col-md-9");
        await page.getByTestId("search-query").fill("Thor Hammer");
        await page.getByTestId("search-submit").click();
        await page.waitForLoadState("networkidle");
        await expect(page.getByTestId("product-name")).toHaveText("Thor Hammer");
    })
});



test.describe("Home page with auth", () => {
    test.use({storageState: ".auth/customer01.json"});
    test.beforeEach(async ({page}) => {
        await page.goto("https://practicesoftwaretesting.com/");
    })

    test("visual test authorized", async({page}) => {
        await page.waitForLoadState("networkidle");
        await expect(page).toHaveScreenshot("home-page-customer01.png")
    })

    test("check customer sign in", async ({page})=>{
        await expect(page.getByTestId("nav-sign-in")).not.toBeVisible();
        await expect(page.getByTestId("nav-menu")).toContainText("Jane Doe"); 
    })
});
