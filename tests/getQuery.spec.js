import { test,request } from "@playwright/test"

test('testing GET  Query ',async({request})=>{
    
     const response=await request.get("https://pokeapi.co/api/v2/pokemon",{
     method : "GET",
     headers: {
         "Content-Type":"application/json",
         "Accept":"application/json",
         } ,           
     })
  console.log(response);
  console.log(await response.json())
  
 }) 
 
 






