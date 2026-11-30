import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { faCircleCheck } from '@fortawesome/free-regular-svg-icons/faCircleCheck'
import Edit from '../components/Edit'
import axiosInstance from '../../apis/axiosInstance'
import { faPlusCircle } from '@fortawesome/free-solid-svg-icons'
import { addBookApi, deleteuserbookApi, getabstractapi, userbookApi, userpurchaseApi } from '../../apis/allApi'
import { toast } from 'react-toastify'
import useDebounce from '../../hooks/useDebounce'

function Profile() {
  const[activetab,setactivetab]=useState(1)
 const [name,setname]=useState("")
 const[pic,setpic]=useState("")
 const[bio,setbio]=useState("")
const[bookdetails,setbookdetails]=useState({
 title:"",
 author:"",
 pages:"",
 imgUrl:"",
 price:"",
  discountPrice:"",
  abstract:"",
 publisher:"",
 isbn:"",
 language:"",
 category:"",
uploadImages:[]
})
 const [preview,setPreview]=useState("")
// console.log(bookdetails);

const [previwlist,setpreviewlist]=useState([])
 const [userbooks, setuserbooks] = useState([])
const [purchasedbooks, setpurchasedbooks] = useState([])
const debounceTilesearch=useDebounce(bookdetails.title,500)

useEffect(() => {
 if(debounceTilesearch){
  // /api call
 generateabstract()
 }
}, [debounceTilesearch])




 useEffect(() => {
  if(sessionStorage.getItem("user")){
    const user=JSON.parse(sessionStorage.getItem("user"))
   setname(user.username)
   setpic(user.picture)
   setbio(user.bio)
  
  }
}, [])
useEffect(() => {
  if(activetab==2){
    getUserBooks()
  }
  else if(activetab==3){
    getPurchasedBooks()
  }
}, [activetab])


const generateabstract= async()=>{
  console.log(debounceTilesearch);
  
   const res=await getabstractapi({title:debounceTilesearch});
console.log(res);
if(res.status==200){
  setbookdetails({...bookdetails,abstract:res.data.content})
}

}

const handleFileUpload=(e)=>{
  const imageFile=e.target.files[0]
  setbookdetails({...bookdetails,uploadImages:[...bookdetails.uploadImages,imageFile]})
const url=URL.createObjectURL(imageFile)
  setPreview(url)
  setpreviewlist([...previwlist,url])
}
const resetForm=()=>{
  setbookdetails({
    title:"",
 author:"",
 pages:"",
 imgUrl:"",
 price:"",
  discountPrice:"",
  abstract:"",
 publisher:"",
 isbn:"",
 language:"",
 category:"",
uploadImages:[]
  })
  setPreview("")
  setpreviewlist([])
}
const handleSunmit= async()=>{
  const {title,author,pages,imgUrl,price,discountPrice,abstract,publisher,isbn,language,category,uploadImages}=bookdetails
  if(title&&author&&pages&&imgUrl&&price&&discountPrice&&abstract&&publisher&&isbn&&language&&category&&uploadImages?.length){
const reqBody=new FormData()
// reqBody.append('title',title)
for(let key in bookdetails){
  if(key!="uploadImages"){
      reqBody.append(key,bookdetails[key])
  }
  else{
    uploadImages?.forEach(imgFile=>
          reqBody.append("uploadImages",imgFile)
        )
  }
}
const res= await addBookApi(reqBody)
console.log(res);
if(res.status==201){
  toast.success("Book added succesfully")
  resetForm()
}
else{
  toast.error(res.response)
}
  }
  else{
    toast.warning("already added")
  }
}
const getUserBooks = async () => {
    const res = await userbookApi()
    
    console.log(res);
    if(res.status==200){
       setuserbooks(res.data)
    }
}

const getPurchasedBooks = async () => {
    const res = await userpurchaseApi()
    console.log(res);
    if(res.status==200){
      setpurchasedbooks(res.data)
    }
    
}
const removebook=async(id)=>{
const res= await deleteuserbookApi(id)
if(res.status==200){
  getUserBooks()
}
}
  return (
    <>
      <UserHeader/>
<div className='bg-blue-950' style={{height:'200px'}}>
 

</div>
 <div style={{width:'200px',height:'200px',borderRadius:'50%',marginTop:'-130px',marginLeft:'70px'}} className='bg-white p-3'>
<img style={{width:'180px',height:'180px',borderRadius:'50%'}} src={pic==""?"https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o=" : pic?.startsWith("https://lh3.googleusercontent.com")?pic:`${axiosInstance.defaults.baseURL}/uploads/${pic}`}alt="" />
    
  </div>
  <div className='md:flex justify-between px-20 mt-5'>
    <div className='items-center flex'>
      <h1 className='font-bold md:text-3xl text-2xl'>{name}</h1>
      <FontAwesomeIcon className='text-blue-400 ms-3' icon={faCircleCheck}/>
    </div>
    
    {/* edit */}
    <div>
       <Edit/>
    </div>


  </div>
  <div className='md:px-20 px-5 my-5 text-justify'>
  {bio}
  </div>
  <div  className='md:px-40'>
   <div className='flex justify-center items-center my-15'>
     <p onClick={()=>setactivetab(1)} className={activetab=='1'?'text-shadow-blue-700 p-4 cursor-pointer border-l border-t border-r  border-gray-500 ':'p-4 cursor-pointer border-b border-gray-500'}>sell books </p>

    <p onClick={()=>setactivetab(2)} className={activetab=='2'?'text-shadow-blue-700 p-4 cursor-pointer border-l border-t border-r  border-gray-500 ':'p-4 cursor-pointer border-b border-gray-500'}>book status</p>

    <p onClick={()=>setactivetab(3)} className={activetab=='3'?'text-shadow-blue-700 p-4 cursor-pointer border-l border-t border-r  border-gray-500 ':'p-4 cursor-pointer border-b border-gray-500'}>purchase history</p>
   </div>
  </div>
  {/* contents */}
     
{
  activetab==1&&
  <div className='bg-gray-500 p-10 my-20 mx-15  ' >
<div className='text-center text-3xl font-medium'>Book details
</div>
<div className='md:grid grid-cols-2 mt-10 w-full'>
<div className='mb-3 px-3'>
  <input value={bookdetails?.title} onChange={(e)=>setbookdetails({...bookdetails,title:e.target.value})} type="text" placeholder='title' className='w-full p-2 rounded placeholder-gray-400 bg-white'/>

</div>
<div className='mb-3 px-3'>
  <input value={bookdetails?.publisher} onChange={(e)=>setbookdetails({...bookdetails,publisher:e.target.value})} type="text" placeholder='publisher' className='w-full p-2 rounded placeholder-gray-400 bg-white'/>

</div>
<div className='mb-3 px-3'>
  <input value={bookdetails?.author} onChange={(e)=>setbookdetails({...bookdetails,author:e.target.value})} type="text" placeholder='Author' className='w-full p-2 rounded placeholder-gray-400 bg-white'/>

</div>
<div className='mb-3 px-3'>
  <input value={bookdetails?.language} onChange={(e)=>setbookdetails({...bookdetails,language:e.target.value})} type="text" placeholder='Language' className='w-full p-2 rounded placeholder-gray-400 bg-white'/>

</div>
<div className='mb-3 px-3'>
  <input value={bookdetails?.pages} onChange={(e)=>setbookdetails({...bookdetails,pages:e.target.value})} type="text" placeholder='No of pages' className='w-full p-2 rounded placeholder-gray-400 bg-white'/>

</div>
<div className='mb-3 px-3'>
  <input value={bookdetails?.isbn} onChange={(e)=>setbookdetails({...bookdetails,isbn:e.target.value})} type="text" placeholder='ISBN' className='w-full p-2 rounded placeholder-gray-400 bg-white'/>
 
</div>
<div className='mb-3 px-3'>
  <input value={bookdetails?.imgUrl} onChange={(e)=>setbookdetails({...bookdetails,imgUrl:e.target.value})} type="text" placeholder='Image URL' className='w-full p-2 rounded placeholder-gray-400 bg-white'/>
 
</div>
<div className='mb-3 px-3'>
  <input value={bookdetails?.category} onChange={(e)=>setbookdetails({...bookdetails,category:e.target.value})} type="text" placeholder='Category' className='w-full p-2 rounded placeholder-gray-400 bg-white'/>
 
</div>
<div className='mb-3 px-3'>
 <textarea value={bookdetails?.abstract} onChange={(e)=>setbookdetails({...bookdetails,abstract:e.target.value})} name="" placeholder='Abstract' id="" className='w-full p-2 rounded placeholder-gray-400 bg-white'></textarea>
 
</div>
<div className='mb-3 px-3'>
  <input value={bookdetails?.price} onChange={(e)=>setbookdetails({...bookdetails,price:e.target.value})} type="text" placeholder='price' className='w-full p-2 rounded placeholder-gray-400 bg-white'/>
 
</div>
<div className='mb-3 px-3'>
  <input value={bookdetails?.discountPrice} onChange={(e)=>setbookdetails({...bookdetails,discountPrice:e.target.value})} type="text" placeholder='Discount price' className='w-full p-2 rounded placeholder-gray-400 bg-white'/>
 
</div>
<div className='flex flex-col justify-center items-center mb-3' >
<div>
  <label htmlFor="bkimg">
    <input onChange={(e)=>handleFileUpload(e)} type="file" id='bkimg' className='hidden'/>
    <img src={preview?preview:"https://i.pinimg.com/1200x/12/e0/c9/12e0c93710aac1993e384915c98d049f.jpg"} style={{borderRadius:'10%'}} alt="" width={100} />
  </label>
 {
  preview&&
   <div className='mt-5 flex'>
    {
     previwlist?.map(imgUrl=>(
      <img src={imgUrl} style={{borderRadius:'10%'}} alt="" width={70} className='mx-2' />

     ))

     
    }
      

  {
    previwlist?.length<3&&
      <label htmlFor="bkimg" className='mt-5 flex'>
     
      
    <input onChange={(e)=>handleFileUpload(e)} type="file" id='bkimg' className='hidden'/>
    <FontAwesomeIcon className=' text-amber-50 ms-3 mt-4 text-2xl' icon={faPlusCircle}/>
  
  </label>
  }
  </div>
 }

  <div className='mt-5'>
    <button className='p-2 bg-yellow-500 mx-5 rounded text-white' onClick={handleSunmit}>UPLOAD</button>
    <button className='p-2 bg-gray-400 mx-5 rounded text-white'onClick={resetForm}>RESET</button>
  </div>
</div>
</div>
</div>
</div>

}
{
  activetab==2&&
   <div className='bg-[#e4e3d2] p-5 md:p-10 my-10 mx-5 md:mx-15 rounded-lg'>

    <h1 className='text-2xl font-bold mb-8 text-center'>Book Status</h1>

    
      {
        userbooks.length>0?
        userbooks.map((book)=>(

         <div className='bg-[#e4e3d2] p-4 sm:p-6 md:p-10 my-6 md:my-20 mx-4 sm:mx-6 lg:mx-auto max-w-6xl'>
  <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 w-full'>

    <div>
      <h1 className='text-2xl font-bold'>{book.title}</h1>
      <p>Author: {book.author}</p>
      <p className='text-blue-500'>Price: ₹{book.price}</p>
      <p className='mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque consequuntur laboriosam autem voluptate praesentium quibusdam aspernatur nostrum natus explicabo eligendi beatae necessitatibus distinctio amet, magni libero neque temporibus corrupti voluptatem.</p>
       <div className='flex mt-3'>

               { 
          book?.status=='pending'?
           <img src="https://thumbs.dreamstime.com/b/opportunity-recovered-305918551.jpg" alt={book.title} style={{width:'120px',height:'120px',objectFit:'contain'}} />
          :
         book?.status=='Approved'?
         <img src="https://yaztalksalot.wordpress.com/wp-content/uploads/2017/07/240_f_94497668_gu1sfadn3yrc0tfoob39lf2nm6mmmoks.jpg" alt="" style={{width:'120px',height:'120px',objectFit:'contain'}} />
         :
         <img  src="https://thumbs.dreamstime.com/b/sold-out-vector-stamp-isolated-white-background-45238467.jpg" alt=""  style={{width:'120px',height:'120px',objectFit:'contain'}}  />
        }
            </div>

    </div>

    <div className='flex flex-col justify-center items-center'>
      <img
        src={book.imgUrl}
        alt={book.title}
        style={{width:'500px',height:'300px',maxWidth:'100%',objectFit:'contain'}}
      />

      <button className='p-2 bg-red-500 rounded text-white mt-3' onClick={()=>removebook(book._id)}>Delete</button>
    </div>

  </div>
</div>

        ))
        :
        <p className='text-center col-span-2'>No books uploaded yet</p>
      }
   
  </div>
}
{
  activetab==3&&(
 purchasedbooks.length>0?
    purchasedbooks.map((book)=>(
      <div className='bg-[#e4e3d2] p-4 sm:p-6 md:p-10 my-6 md:my-20 mx-4 sm:mx-6 lg:mx-auto max-w-6xl'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 w-full'>

          <div>
            <h1 className='text-2xl font-bold'>{book.title}</h1>
            <p>Author: {book.author}</p>
            <p className='text-blue-500'>Price: ₹{book.price}</p>
           
            <div className='flex mt-3'>

               { 
         book?.status=='sold' &&
         <img  src="https://thumbs.dreamstime.com/b/sold-out-vector-stamp-isolated-white-background-45238467.jpg" alt=""  style={{width:'120px',height:'120px',objectFit:'contain'}}  />
        }
            </div>
         
          </div>

          <div className='flex justify-center items-center'>
            <img
              src={book.imgUrl}
              alt={book.title}
              style={{width:'500px',height:'300px', maxWidth:'100%',objectFit:'contain'}}
            />
          </div>

        </div>
      </div>
    ))
    :
    <p className='text-center text-red-400 mb-3'>No purchased books yet</p>
  )
 

}


      <Footer/>
    </>
  )
}

export default Profile