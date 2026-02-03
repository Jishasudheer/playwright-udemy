import { test,request } from "@playwright/test"
test('testing POST graphql Query ',async({request})=>{
    const ExampleQuery =`query ExampleQuery {
     roadster {
       apoapsis_au
     }
   }
        
    `;
     const response=await request.post("https://spacex-production.up.railway.app/",{
     method : "POST",
     headers: {
         "Content-Type":"application/json",
         "Accept":"application/json",
         } ,
 
     data : {
         query : ExampleQuery
     }   
     })
  console.log(response);
  console.log(await response.json())
  var jsonData=await response.json()
  const data = jsonData
  console.log(jsonData)
  // Extract data
  const roadster=jsonData.data.roadster; 
  const apo = roadster.apoapsis_au;
  console.log(apo)
 })