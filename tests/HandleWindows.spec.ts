import{test, expect, chromium} from "@playwright/test"
test('Handle pages /windows', async()=>{
      //without using default page fixture then create own page with below steps
      //using chromium module to create browser
      //browsers contains contexts, contexts (from new context) contains pages
      const browser=await chromium.launch()
      const context=await browser.newContext()
      
      const page1 = await context.newPage()
      const page2 = await context.newPage()

      const allPages = context.pages()
      console.log("number of pages created ",allPages.length)


})

