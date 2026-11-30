import React, { useEffect, useState } from 'react'
import Adminheader from '../component/Adminheader'
import Sidebar from '../component/Sidebar'
import { Link } from 'react-router-dom'
import { allBooksApi, getadminbookapi, getuserlistapi, updatebookApi } from '../../apis/allApi'
import axiosInstance from '../../apis/axiosInstance'

function Resource() {
   const[activetab,setactivetab]=useState(1)
   const [books,setbooks]=useState([])
   const [users,setusers]=useState([])
   const allbook=async()=>{
    const res=await getadminbookapi("")
    console.log(res);
    if(res.status==200){
      setbooks(res.data)
    }
   }
   useEffect(()=>{
  if(activetab==1){
    allbook()
  }
  if(activetab==2){
    allusers()
  }
},[activetab])
   const allusers=async()=>{
  const res=await getuserlistapi()
  console.log(res)
  
  if(res.status==200){
    setusers(res.data)
  }
}

const updatebook=async(id)=>{
const res=await updatebookApi(id)
if(res.status==200){
  allbook()
}

}
  return (
    <>
    <Adminheader/>
<div className="grid grid-cols-5">
<div className="col-span-1">
<Sidebar/>
</div>
<div className="col-span-4">
<div  className='md:px-40'>
   <div className='flex justify-center items-center my-15'>
     <p onClick={()=>setactivetab(1)} className={activetab=='1'?'text-shadow-blue-700 p-4 cursor-pointer border-l border-t border-r  border-gray-500 ':'p-4 cursor-pointer border-b border-gray-500'}>Book list </p>

    <p onClick={()=>setactivetab(2)} className={activetab=='2'?'text-shadow-blue-700 p-4 cursor-pointer border-l border-t border-r  border-gray-500 ':'p-4 cursor-pointer border-b border-gray-500'}>User list</p>

   
   </div>
  </div>
  {/* contents */}
  {
  activetab==1&&
   <div className='md:grid grid-cols-4 ms-5'>
                
               {
                books?.length>0&&
                books?.map(bk=>(
                  <div className='border rounded shadow text-center w-50 flex flex-col items-center '>
                 <Link to={`/book/${bk?._id}/view`}>
                  <img src={bk?.imgUrl}    alt=""  />
                  </Link>
                  <h4 className='text-center'>{bk?.author}</h4>
                  <h5 className='text-center'> {bk?.title}</h5>
                  <p className='text-center'>{bk?.price}</p>       
                  {bk?.status=='pending' ?
                    <button onClick={()=>updatebook(bk?._id)} className='bg-green-800 text-white rounded p-2 mb-2'>Approve</button>
                    :
                    <img src="https://media.istockphoto.com/id/691856234/vector/flat-round-check-mark-green-icon-button-tick-symbol-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=hXL5nXQ2UJlh4yzs2LyZC4GtctQG0fs-mk30GPPbhbQ=" alt="" width={50} />
                    }       
                </div>
                ))
                }
               
            
  
              </div>
  }
  {
  activetab==2&&
  <div className='md:grid grid-cols-3 ms-5 gap-5'>
    {
      users?.length>0?
      users.map(user=>(
        <div className='border rounded shadow text-center p-3 bg-gray-300'>
          <h6 className='text-red-500 font-bold'>ID: {user._id}</h6>
          <div className='flex items-center justify-evenly'>
            <img style={{width:'100px',height:'100px',borderRadius:'50%'}} src={user.picture?`${axiosInstance.defaults.baseURL}/uploads/${user.picture}`:'https://i.pinimg.com/736x/5e/d6/39/5ed63905c998c5c3cd29f2ab3890ee2e.jpg'} alt="" />
            <div>
              <h3>{user.name}</h3>
              <h3>{user.email}</h3>
            </div>
          </div>
        </div>
      ))
      :
      <p>No users found</p>
    }
  </div>
}
</div>
</div>
    
    </>
  )
}

export default Resource