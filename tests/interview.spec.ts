import{test, expect} from "@playwright/test"
test('output = inputs', async()=>{

      let a = [4,2,1,5,3]
console.log("Before sort in an array ",a)
let even:any =[]
let k=0
let n=a.length

for(let i=0; i<n-1; i++)
{
      for(let j=0; j<n-1; j++)
      {
             if(a[j]-5)
                  {
                         
                        even[k++]=a[j]
                  }
             
           /* if(a[j]>a[j+1])
                  {
                        let temp = a[j]
                        a[j] = a[j+1]
                        a[j+1]  = temp
                  }
                        */
      
      }
}
console.log("after sort", even)



})
