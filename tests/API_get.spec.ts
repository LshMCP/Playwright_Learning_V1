import{test, expect} from "@playwright/test"
test('GET user API', async({request})=>{

      const response = await request.get("https://jsonplaceholder.typicode.com/users22") //end point or url
      const jsData = await response.json() //convert to json format
      console.log(jsData)
      //console.log(await response.json())
      let stCode = response.status()// to find status code
      console.log(stCode)
      //expect(response.status()).toBe(200) // validate status code
      




})