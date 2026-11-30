import apiservice from "./apiService";


//register api
export const registerAPI= async(reqBody)=>{
   return await apiservice('POST','/register',reqBody)
}
// login api
export const loginAPI= async(reqBody)=>{
   return await apiservice('POST','/login',reqBody)
}
// googlelogin
export const googleLoginapi= async(reqBody)=>{
   return await apiservice('POST','/google-login',reqBody)
}
// user edit api
export const userUpdateApi= async(id,reqBody)=>{
   return await apiservice('PUT',`/user/${id}`,reqBody)
}
// add book api
export const addBookApi= async(reqBody)=>{
   return await apiservice('POST',`/book`,reqBody)
}
// get book api
export const homeBookApi= async()=>{
   return await apiservice('GET',`/home-books`,{})
}
// get all books except logged-in user's books
export const allBooksApi = async (searchkey) => {
    return await apiservice('GET', `/books?search=${searchkey}`,{})
}
export const userbookApi = async () => {
    return await apiservice('GET', `/user-books`,{})
}

export const userpurchaseApi = async () => {
    return await apiservice('GET', `/purchased-book`,{})
}


export const deleteuserbookApi = async (id) => {
    return await apiservice('DELETE', `/books/${id}`,{})
}


export const viewbookApi = async (id) => {
    return await apiservice('GET', `/book/${id}`,{})
}
// payment api

export const paymentApi = async (id) => {
    return await apiservice('GET', `/make-payment/${id}`,{})
}

export const verifypaymentApi = async (reqBody) => {
    return await apiservice('POST', `/verify-payment`,reqBody)
}

export const getuserlistapi = async () => {
    return await apiservice('GET', `/users`,{})
}

export const getadminbookapi = async () => {
    return await apiservice('GET', `/admin-books`,{})
}

export const updatebookApi = async (id) => {
    return await apiservice('PUT', `/book-status/${id}`,{})
}


export const admineditApi = async (id,reqBody) => {
    return await apiservice('PUT', `/admin-edit/${id}`,reqBody)
}

export const getabstractapi = async (reqBody) => {
    return await apiservice('POST', `/books-ai`,reqBody)
}