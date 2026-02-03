import { test,expect } from "@playwright/test";
test.beforeAll(async()=>{
    console.log("this is Beforeall Hook.......");
})
test.afterAll(async()=>{
    console.log("this is Afterall hook.....");
})
test.beforeEach(async()=>{
    console.log("this is beforeEach hook....");
})
test.afterEach(async()=>{
    console.log("this is afterEach hook.....");
})
test.describe('Group 1',()=>{
    test('test1',async({page})=>{
        console.log("this is test-----1");
    })
    test('test2',async({page})=>{
        console.log("this is test-----2");
    })

})
test.describe('Group2',()=>{
    test('this is test3',async({page})=>{
        console.log("test-----3");
    })
    test('this is test4',async({page})=>{
        console.log("test-----4");
    })
})
