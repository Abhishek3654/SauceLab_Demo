export type LoginResult= "success" | "fail";

export interface LoginTestData
{
    username:string;
    password:string;
    expectedResult:LoginResult;
    products:string[];
}