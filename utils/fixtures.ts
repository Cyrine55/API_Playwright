import { test as base} from '@playwright/test'
import { addBook, getToken,deletebook } from './booking.helper';
import { defaultBooking } from './booking.data';
export { expect } from '@playwright/test'


export const test = base.extend<{ token: string ;bookid: number}>({
   
 token: async ({ request }, use) => { 
    const token=await getToken(request);
    await use(token)
 },   

bookid:async({ request ,token}, use) => { 
const bookid =await addBook(request, defaultBooking);
 await use(bookid)
await deletebook(request, bookid, token);
}

})
