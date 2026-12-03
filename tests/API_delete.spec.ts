import{test, expect} from "@playwright/test"
test('delete user', async({request})=>{

      const response = await request.delete("https://jsonplaceholder.typicode.com/users/1")
      console.log(await response.status())

      expect(response.status()).toBe(200)



})