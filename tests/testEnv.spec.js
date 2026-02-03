import { env } from "../data/envDetails.js";
import { test } from "@playwright/test"

test('testing enviornment ',async({page})=>{
 await page.goto(env.baseURL);
 console.log({env})
})
