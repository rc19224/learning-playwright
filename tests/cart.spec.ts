import {test, expect} from "@playwright/test";
import { time } from "console";

test.describe("Add items to Cart", ()=>{
    // write code for login using storage state
    test.use({storageState: ".auth/customer01.json"});
    // before each test, navigate to home page
    test.beforeEach(async ({page}) => {
        await page.goto("https://practicesoftwaretesting.com/");
    })
    // search for Combination Pliers and add to cart
    test("Add Combination Pliers to cart", async({page}) => {
        const productGrid = page.locator(".col-md-9");
        await page.getByTestId("search-query").fill("Combination Pliers");
        await page.getByTestId("search-submit").click();
        await page.waitForLoadState("networkidle");
        await expect(page.getByTestId("search-term")).toHaveText("Combination Pliers");
        // click on image then it redirects to product details page and click add to cart
        await productGrid.getByRole("link").first().click();
        await page.waitForLoadState("networkidle");

        await page.getByTestId("add-to-cart").click();
        await page.waitForLoadState("networkidle");

        await page.getByTestId("nav-cart").click();
        await page.waitForLoadState("networkidle");
        
        // expect(page.getByTestId("product-title")).toHaveText("Combination Pliers");

        await page.getByTestId("proceed-1").click();
        await page.waitForLoadState("networkidle");
        await page.getByTestId("proceed-2").click();
        await page.waitForLoadState("networkidle");

        // state and postal code are not filling properly, so added timeout
        await page.getByTestId("street").fill("street", { timeout: 5000 });
        await page.getByTestId("city").fill("city", { timeout: 5000 });
        await page.getByTestId("state").fill("state", { timeout: 5000 });
        await page.getByTestId("country").fill("country", { timeout: 5000 });
        await page.getByTestId("postal_code").fill("000", { timeout: 5000 });
        await page.waitForLoadState("networkidle");
        await page.getByTestId("proceed-3").click();
        await page.waitForLoadState("networkidle");

        //select Buy Now Pay Later from dropdown
        await page.getByTestId("payment-method").selectOption("buy-now-pay-later");
        await page.waitForLoadState("networkidle");

        await page.getByTestId("monthly_installments").selectOption("3");
        await page.waitForLoadState("networkidle");
    
        await page.getByTestId("finish").click();
        await page.waitForLoadState("networkidle");

        expect(page.getByTestId("payment-success-message")).toHaveText("Payment was successful");
        
        

    })
})