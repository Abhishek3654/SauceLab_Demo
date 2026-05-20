    import {test, expect } from '../../fixtures/pageFixture' //Import Fixture


    import  dataset from '../../testData/testData.json' with {type:"json"};
    import {LoginTestData} from '../../utils/commonUtils'
    const testData: LoginTestData[] = dataset as LoginTestData[];

    for(const data of testData )
    {

    test(`Verify Login test for user: ${data.username}`, async({
        page,
        loginPage,
        dashboardPage})=>
    {

        //LoginPage--Step 1: Navigate and login using JSON data
        await loginPage.goTo();

        await loginPage.Login(data.username, data.password)
        //await loginPage.Login(process.env.USERNAME!, process.env.PASSWORD!) //various env
        
        //DashboardPage
        if(data.expectedResult==="success")
        {
        // Assert landed on inventory page
        await expect(page).toHaveURL(/inventory/);
        await dashboardPage.addMultipleProduct(data.products);
        await expect(page.locator('.shopping_cart_badge')).toHaveText(data.products.length.toString());
        }
        else{
        // Assert error message is visible
        await expect(loginPage.errorMsg).toBeVisible();
        const text= await loginPage.errorMsg.innerText();
        console.log(text);
        }
        

    });
        
    };