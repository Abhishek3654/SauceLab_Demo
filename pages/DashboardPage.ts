import {Page} from '@playwright/test';

export class DashboardPage
{
    readonly page:Page;

    constructor(page:Page)
    {
        this.page =page;   
    }

    private getProductLocator(productName:string)
    {
        return this.page.locator(`#add-to-cart-${productName}`);
    }


    async addProductToCart(productName:string)
    {
      await this.getProductLocator(productName).click();
    }

    async addMultipleProduct(products:string[])
    {
        for(const product of products)
        {
            await this.addProductToCart(product);
        }
    }
}