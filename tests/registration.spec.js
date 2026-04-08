const { test,  expect } = require('@playwright/test');

test('Registration Page', async({ page }) => {
        await page.goto('https://d9-customer.credilio.in/v2/credit-card/apply?utm_org_code=ORG01093&pageState=CREATE_LEAD');
        const pageTitle = page.title();
        console.log('Page Title is:- ', pageTitle);
        await expect(page).toHaveTitle('Get Best Credit Card Offers!');
        const pageUrl = page.url();
        console.log('Page URL is :- ', pageUrl);
        await expect(page).toHaveURL('https://d9-customer.credilio.in/v2/credit-card/apply?utm_org_code=ORG01093&pageState=CREATE_LEAD');
       
        await page.fill("input[id='mobile']", '9820675766');
        await page.fill("input[id='fullName']", 'Saswat Suksindhu Chaturvedi');
        await page.fill("input[id='pincode']", '400055');
        await page.click("input[id='v-0-0-1-4']");
        await page.click("button[type='submit']");



        page.close();




    }


)