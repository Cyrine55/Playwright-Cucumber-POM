import { Page } from "@playwright/test";
import { BasePage    
 } from "./BasePage";

 import allLocators from "../locators/locators.json";

 export class RegistrationPage extends BasePage {

    private locators = allLocators.RegistrationPage;

    constructor(page: Page) {
        super(page);
    }


    async navigateToHomePage() {
        await this.navigateTo('/');
    }


    async set_name(name: string) {
        await this.fill(this.locators.name, name);
    }

    async set_phone_no(phone: string) {
        await this.fill(this.locators.phone, phone);
    }

    async set_country(country: string) {
        await this.select(this.locators.country, country);
    }

    async set_email(email: string) {
        await this.fill(this.locators.email, email);
    }

    async set_username(username: string) {
        await this.fill(this.locators.username, username);
    }

    async set_password(password: string) {
        await this.fill(this.locators.password, password);
    }

    async set_city(city: string) {  
        await this.fill(this.locators.city, city);
    }

    async submit_form() {
        await this.click(this.locators.submitBtn);
    }

 }