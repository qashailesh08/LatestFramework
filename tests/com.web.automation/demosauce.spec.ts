import {test} from "@playwright/test";


test("TC001- Valid Login @Smoke",async ({page})=>{

   await page.goto("https://sauce-demo.myshopify.com/");
   console.log("Login Page Title:- ",await page.title())

});