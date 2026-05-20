import {APIRequestContext} from '@playwright/test';

export class ApiHelper{

    readonly request:APIRequestContext;

    constructor(request:APIRequestContext)
    {
        this.request =request;
    }

    async loginViaApi(username:string, password:string){
        const response=await this.request.post('https://www.saucedemo.com/api/login',{
            data:{
                username,
                password
            }
        });
        //Assert API response success
        if(!response.ok()){
            throw new Error (`APi Login Failed: ${response.status()} ${response.statusText()}`);
        }

        return response;


    }
    
}