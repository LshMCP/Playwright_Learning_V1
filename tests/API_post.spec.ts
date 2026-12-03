import{test, expect} from "@playwright/test"
test('creating user using POST', async({request})=>{

      const response = await request.post("https://jsonplaceholder.typicode.com/users",{
            data : 
            {
                  name : 'test user yogi',
                  email : "yogi@example.com"
            }
      })
      const responseBody = await response.json()
      console.log(responseBody)

      const stcode = response.status()
      console.log(stcode)
      
      expect(response.status()).toBe(201)


})