import {test, expect} from "@playwright/test"
test('response body validation', async({request})=>{

      const response = await request.get("https://jsonplaceholder.typicode.com/users")
      console.log(await response.json())
      expect(response.status()).toBe(200)

      //validate array length
      const data = await response.json()
      console.log(data.length)
      expect(Array.isArray(data)).toBeTruthy()



})