import { test } from '@playwright/test';

test('', async ({ page }) => {

    console.log(process.env.PRACTICE_USERNAME);
    console.log(process.env.PRACTICE_PASSWORD);
});

test('@env-test Testing environment varialbes', async ({ page }) => {
    console.log(`Username is: ${process.env.PRACTICE_USERNAME}`);
    console.log(`Userpassword is: ${process.env.PRACTICE_PASSWORD}`);
})

    test('bypass auth - encode', async ({ page }) => {
        let encodedCredential = Buffer.from(`${process.env.PRACTICE_USERNAME}:${process.env.PRACTICE_PASSWORD}`).toString("base64");
        await page.setExtraHTTPHeaders({ 'Authorization': `Basic ${encodedCredential}` });
        page.goto('https://the-internet-5chk.onrender.com/basic_auth');
        await page.waitForTimeout(3000);
    });
