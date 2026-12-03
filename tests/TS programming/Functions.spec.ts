import{test, expect} from '@playwright/test'

test('functions', async()=>{

      function add(x:number, y:number) : number
      {
            return x+y
      }

      let z:number=add(5,3) //else console.log(add(5,3))
      console.log(z)
      //arguments and parameters are same but while passing we say arguments
      // at the time of receiving we say parameter thats the difference
})

test('Rest parameters-No limit', ()=>{

      function addNumbers(...nums : number[])
      {
            let i
            let sum: number =0

            for(i=0; i<nums.length; i++)
            {
                  sum=sum+nums[i]
            }
            console.log("sum of numbers", sum)
      }

      addNumbers(1,2)
      addNumbers(1,2,5)
      addNumbers(10,20,30,50,60)
})