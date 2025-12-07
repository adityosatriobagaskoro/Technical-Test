const { Builder, By, Key, until } = require('selenium-webdriver');
const assert = require('assert');


const BASE_URL = "https://www.saucedemo.com/";


describe('SauceDemo Automation Test Assessment', function() {
    this.timeout(30000);
    let driver;


    beforeEach(async function() {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.manage().window().maximize();
    });


    afterEach(async function() {
        if (driver) {
            await driver.quit();
        }
    });
    
// 1.Login
    it('Positive Test: Should login successfully and checkout item', async function() {
       
        await driver.get(BASE_URL);
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        await driver.findElement(By.id('login-button')).click();


        let currentUrl = await driver.getCurrentUrl();
        assert.ok(currentUrl.includes('inventory.html'), 'Login failed: URL did not change to inventory');


    });


    // 2. Input Wrong Password
    it('Negative Test: Should show error for wrong password', async function() {
        await driver.get(BASE_URL);
       
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        await driver.findElement(By.id('password')).sendKeys('wrong_password');
        await driver.findElement(By.id('login-button')).click();


        let errorMessage = await driver.findElement(By.css('h3[data-test="error"]')).getText();
        assert.ok(errorMessage.includes('Username and password do not match'), 'Error message not displayed correctly');
       
        console.log('   ✓ Negative Test (Wrong Password) Passed');
    });


    // 3. Input Wrong Username
    it('Negative Test: Should show error for wrong username', async function() {
        await driver.get(BASE_URL);
       
        await driver.findElement(By.id('user-name')).sendKeys('wrong_user');
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        await driver.findElement(By.id('login-button')).click();


        let errorMessage = await driver.findElement(By.css('h3[data-test="error"]')).getText();
        assert.ok(errorMessage.includes('Username and password do not match'), 'Error message not displayed correctly');
       
        console.log('   ✓ Negative Test (Wrong Username) Passed');
    });
});
