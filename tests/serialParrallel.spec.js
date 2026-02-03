import { test,expect } from "@playwright/test"
//test.describe.configure({mode :"parallel"})
test.describe.configure({mode:"serial"})

test.describe('Group 1',async()=>{
    test('test1',async({page})=>{
        console.log("test-----1")
    })
    test('test2',async({page})=>{
        console.log("test-----2")
    })

})
test.describe('Group2',async()=>{
    test('test3',async({page})=>{
        console.log("test-----3")
    })
    test('test4',async({page})=>{
        console.log("test-----4")
    })
})

test.describe('Group3',async()=>{
    test('test5',async({page})=>{
        console.log("test-----5")
    })
    test('test6',async({page})=>{
        console.log("test-----6")
    })
})

test.describe('Group4',async()=>{
    test('test7',async({page})=>{
        console.log("test-----7")
    })
    test('test8',async({page})=>{
        console.log("test-----8")
    })
})
