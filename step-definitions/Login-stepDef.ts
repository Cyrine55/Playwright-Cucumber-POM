import { Given, When, Then} from '@cucumber/cucumber'
import { Page,Browser, chromium, expect } from '@playwright/test';

import { assert } from 'console';


export let page:Page;
export let browser:Browser;

Given('I navigate to the facebook page',async function () {
browser=await chromium.launch({
headless:false,
});

page=await browser.newPage();
await page.goto("https://www.facebook.com/");
 
});



When('I validate the page title',async function () {
 const title=await page.title();
 expect(title).toBe('Facebook - Connexion ou inscription');
 console.log(`the title is : ${title}`);

});

Then('I enter the username as {string}', async function (string) {
          
    await page.locator('input[id="email"]').fill(string);
         });



Then('I enter the password as {string}',async function (string) {
           
         await  page.locator('input[id="pass"]').fill(string);
         });


Then('I click the login button', async function () {
await page.locator('button[name="login."]').click();
await page.close();
await browser.close();
});

