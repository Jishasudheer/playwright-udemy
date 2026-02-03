
import * as nodeFetch from "node-fetch"

export const getAPI = async (request) => {
    const response = await request.get('${baseUrl}/users/2')
    expect(response.status()).toBe(200)
}
