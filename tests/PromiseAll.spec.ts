import{test, expect, chromium, Page} from "@playwright/test"
test('New window, tab', async({page: Page})=>{

//default fixtures > browser, page, request these are global variables
//page is combination of (newContext() + newPage())
//create object to store new tab
//
//
//Browser ->new incognito tab means fresh page-free from cookies, NO pluggin 
//page -> just a new tab 
     const browser= await chromium.launch({headless : false});
     const context = await browser.newContext()
     const page = await context.newPage()

     await page.goto("https://demoqa.com/")
     await page.locator("text = Alerts, Frame & Windows").click()
     await page.locator("//span [text()='Browser Windows']").click()

     
     //const [newTab] = await Promise.all([page.waitForEvent('popup'),parentClick.click()])

     //const [newPage] = await Promise.all([context.waitForEvent('page'),parentClick.click()])








})