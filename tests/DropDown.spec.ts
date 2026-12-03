import {test, expect } from "@playwright/test";

test('handle drop down', async({page})=>{

      await page.goto("https://testautomationpractice.blogspot.com/")

      //using label, index, name
      await page.locator('#country').selectOption({label: 'india'})
      await page.waitForTimeout(5000)



})