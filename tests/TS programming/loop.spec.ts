//while loop executes as long as the condition is true

import { test, expect } from '@playwright/test';

test('loop', async()=>{

      let i:number = 1

while (i<=6)
{
      console.log(i)
      i++
}
})
test('print even number', async()=>{

let i:number = 1
while(i<=10)
{
      if(i%2==0)
      {
            console.log(i)
      }
      i++
}
})
test('print odd number', async()=>{

let i:number = 1
while(i<=10)
{
      if(i%2!=0)
      {
            console.log(i)
      }
      i++
}
})

test('Do while loop', async()=>{

let i:number = 10
do
{
      console.log(i)
      i++
}while(i<=10)
})
/*
//for(initialization; condition ; inc/dec)
{
      //statements
}*/
test('for loop', async()=>{


})