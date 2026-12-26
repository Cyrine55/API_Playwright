import { expect, APIRequestContext } from '@playwright/test'
export async function getToken(request: APIRequestContext): Promise<string> {
    const username = process.env.API_USERNAME;
    const password = process.env.API_PASSWORD;
    if (!username || !password) {
        throw new Error('API_USERNAME et API_PASSWORD doivent être définis (fichier .env ou secrets CI)');
    }
    const auth = { username, password };
    const tokenreq = await request.post('/auth', { data: auth })
    expect(tokenreq.status()).toBe(200);

    const tokenjson = await tokenreq.json();
    expect(tokenjson).toHaveProperty('token');
    const token = tokenjson.token;
    return (token);
}


export async function addBook(request:APIRequestContext,booking:object): Promise<number>{
const bookreq= await request.post('/booking',{data:booking});

expect (bookreq.status()).toBe(200);
const book=await bookreq.json();

        expect (book).toHaveProperty('bookingid');
        const bookid =  book.bookingid;
        return bookid

}

export async function deletebook(request:APIRequestContext,bookid:number,token:string){
    const bookdeletereq= await request.delete(`/booking/${bookid}`,
        {headers:{Cookie:`token=${token}` }})
        expect(bookdeletereq.status()).toBe(201);
    
}