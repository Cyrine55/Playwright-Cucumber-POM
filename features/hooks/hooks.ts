 import { Before, After, BeforeAll,AfterAll,Status} from '@cucumber/cucumber';
import { page, browser } from '../../step-definitions/Login-stepDef';


 import fs from 'fs';
import path from 'path';




/*Before(async function (this: CustomWorld) {
    await this.init();
});*/

/*After(async function (this: CustomWorld) {
     await this.close();
});*/

/*After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshotPath = path.resolve(`screenshots/${Date.now()}.png`);

    // Ensure folder exists
    fs.mkdirSync(path.dirname(screenshotPath), { recursive: true });

    // Capture and save screenshot
    await this.page.screenshot({ path: screenshotPath, fullPage: true });

    // Attach screenshot to report (if supported by reporter)
    const imageBuffer = fs.readFileSync(screenshotPath);
    await this.attach(imageBuffer, 'image/png');
    await page.close();
    await browser.close();
   
  }
 });*/
 After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED) {
    try {
      const currentPage = this.page || page;
      const currentBrowser = this.browser || browser;
      
      const screenshotPath = path.resolve(`screenshots/${Date.now()}.png`);
      fs.mkdirSync(path.dirname(screenshotPath), { recursive: true });

      await currentPage.screenshot({ path: screenshotPath, fullPage: true });

      const imageBuffer = fs.readFileSync(screenshotPath);
      await this.attach(imageBuffer, 'image/png');
  
       await currentPage.close();
       await currentBrowser.close();

      console.log('Screenshot capturé :', screenshotPath);
    } catch (err) {
      console.error('Erreur lors de la capture du screenshot :', err);
    }
  }
});




 