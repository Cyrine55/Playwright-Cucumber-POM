/*import { Given, When, Then} from '@cucumber/cucumber'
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

*/


/*import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../features/hooks/world';
import { expect } from '@playwright/test';



Given('I navigate to the registration page', async function (this: CustomWorld) {

    await this.page.goto('https://way2automation.com/way2auto_jquery/index.php');
    expect(this.page.url()).toBe('https://way2automation.com/way2auto_jquery/index.php');



});

When('I enter the name as {string}', async function (this: CustomWorld, name: string) {

    await this.pages.registrationPage.set_name(name);

});

Then('I enter the phone number as {string}', async function (this: CustomWorld, phone: string) {


    await this.pages.registrationPage.set_phone_no(phone);


});



Then('I enter the email as {string}', async function (this: CustomWorld, email: string) {
    await this.pages.registrationPage.set_email(email);
});


Then('I select the country as {string}', async function (this: CustomWorld, country: string) {
    await this.pages.registrationPage.set_country(country);
});


Then('I enter the city as {string}', async function (this: CustomWorld, city: string) {
    await this.pages.registrationPage.set_city(city);
});

When('I enter the username as {string}', async function (this: CustomWorld, username: string) {
    await this.pages.registrationPage.set_username(username);
});

When('I enter the password as {string}', async function (this: CustomWorld, password: string) {
    await this.pages.registrationPage.set_password(password);
});


Then('I click the register button', async function (this: CustomWorld) {
    await this.pages.registrationPage.submit_form();
    await this.pages.page.waitForTimeout(2000);

});

*/