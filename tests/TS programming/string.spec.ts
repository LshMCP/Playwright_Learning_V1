import{test,expect} from '@playwright/test'
test('string methods', ()=>{

let str: string = "hello playwright"
console.log(` ${str}`)

let words:string[]=str.split(" ") //use delimiter 'space' or ','  - return array
console.log(words)

})