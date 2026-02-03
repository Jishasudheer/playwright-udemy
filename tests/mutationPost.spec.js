import { test, expect } from '@playwright/test';
test('should be able to add a new Character', async ({ request }) => {
    const response = await request.post("https://rahulshettyacademy.com/gq/graphql", {
      data: {
        query: `mutation{
          createLocation(location:{
              name:"Cerosh"
              type:"Hero"
              dimension:"Malayalam"
          }){
              id
          }
      }`
      }
    });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    console.log(await response.json())
    var jsonData=await response.json()
    // Extract data
    const location=jsonData.data.createLocations; 
    const id = location.id;
    console.log({id})
  });