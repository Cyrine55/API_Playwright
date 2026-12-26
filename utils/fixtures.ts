import { test as base} from '@playwright/test'
import { addBook, getToken,deletebook } from './booking.helper';
import { defaultBooking } from './booking.data';

export const test = base.extend<{ token: string }>({
 token: async ({ request }, use) => { 
    const token=await getToken(request);
    await use(token)
 }   


})
export { expect } from '@playwright/test'