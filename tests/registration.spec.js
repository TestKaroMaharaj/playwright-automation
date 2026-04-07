const { test, except, expect } = require('@playwright/test');

test('Registration Page', async({ page }) => {
        await page.goto('https://d9-customer.credilio.in/v2/credit-card/apply?utm_org_code=ORG01093&pageState=CREATE_LEAD');
        const pageTitle = page.title();
        console.log('Page Title is:- ', pageTitle);
        await expect(page).toHaveTitle('Get Best Credit Card Offers!');
        const pageUrl = page.url();
        console.log('Page URL is :- ', pageUrl);
        await expect(page).toHaveURL('https://d9-customer.credilio.in/v2/credit-card/apply?utm_org_code=ORG01093&pageState=CREATE_LEAD');

        await page.close;


    }


)