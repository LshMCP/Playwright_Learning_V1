import{test, expect} from "@playwright/test"
test('update user using PUT', async({request})=>{

      const response = await request.put("https://jsonplaceholder.typicode.com/users/1",{
            data : 
            {
                  name : 'updated name',
                  email : 'update email@example.com'
            }
      }) //rerource is 1
      const responseBody = await response.json() //backend date is updated
      console.log(responseBody)

      console.log("Status code is:", await response.status())

      expect(response.status()).toBe(200)




})