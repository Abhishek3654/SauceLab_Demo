import { mergeTests, expect } from '@playwright/test';
import { test as pageTest }   from '../../fixtures/pageFixture.js';  
import { test as apiTest }    from '../../fixtures/apiFixture.js'; 
import dataset                from '../../testData/testData.json' with { type: "json" };
import { LoginTestData }      from '../../utils/commonUtils.js'


const myTest = mergeTests(pageTest, apiTest);

const testData = dataset as LoginTestData[];

for (const data of testData) {

    myTest(`API Login - ${data.username}`, async ({ page, dashboardPage }) => {

        // Step 1: Inject session cookie
        await page.context().addCookies([{
            name:   'session-username',
            value:  data.username,
            domain: 'www.saucedemo.com',
            path:   '/',
        }]);

        if (data.expectedResult === 'success') {

            // Step 2: Navigate directly to inventory
            await page.goto('/inventory.html');
            await expect(page).toHaveURL(/inventory/);

            // Step 3: Add products and assert badge
            await dashboardPage.addMultipleProduct(data.products);
            await expect(page.locator('.shopping_cart_badge'))
                .toHaveText(data.products.length.toString());

        } else {

            // Step 2: Should bounce back to login
            await page.goto('/inventory.html');

        }
    });
}