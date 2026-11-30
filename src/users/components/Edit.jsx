import { faPenToSquare } from '@fortawesome/free-regular-svg-icons/faPenToSquare'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { faPen } from '@fortawesome/free-solid-svg-icons/faPen'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import axiosInstance from '../../apis/axiosInstance'
import { toast } from 'react-toastify'
import { userUpdateApi } from '../../apis/allApi'
import { useNavigate } from 'react-router-dom'

function Edit() {
const [modalstatus,setmodalstatus]=useState(false)
const[userDetails,setUserDetails]=useState({id:"",username:"",password:"",cpassword:"",bio:"",picture:""})
const [existingDp,setexistingDp]=useState("")
const [preview,setpreview]=useState("")
const[passrdMatch,setPassrdMatch]=useState(true)
const[imageFile,setImgFile]=useState(false)
// console.log(preview);
// console.log(userDetails);
const navigate=useNavigate()


useEffect(() => {
 if(sessionStorage.getItem("user")){
  const user=JSON.parse(sessionStorage.getItem("user"))
  setUserDetails({...userDetails,id:user._id,username:user.username,bio:user.bio})
  setexistingDp(user?.picture)
 }
}, [])
const handleFileUpload=(e)=>{
 const imageFile=e.target.files[0]

 if(imageFile.type.startsWith("image/")){
setUserDetails({...userDetails,picture:e.target.files[0]})
setpreview(URL.createObjectURL(e.target.files[0]))
setImgFile(true)
 }
 else{
  setImgFile(false)
 }

}
const checkPasswordMatch=(data)=>{
setUserDetails({...userDetails,cpassword:data})
userDetails.password==data?setPassrdMatch(true):setPassrdMatch(false)
}
const resetProfileForm=()=>{
  const user=JSON.parse(sessionStorage.getItem("user"))
  setUserDetails({id:user._id,username:user.username,bio:user.bio,picture:"",password:"",cpassword:""})
  setexistingDp(user?.picture)
  setpreview("")
  setPassrdMatch(true)
  setImgFile(false)
}

// api call function
const handleUpdate=async()=>{
  const {id,username,password,cpassword,bio,picture}=userDetails
  if(username){

//  api call

const reqBody=new FormData()
for( let key in userDetails){
  if(key!='picture'){
    reqBody.append(key,userDetails[key])
  }
  else{
    preview?reqBody.append("picture",picture):reqBody.append("picture",existingDp)
  }
}
const res=await userUpdateApi(id,reqBody)
console.log(res);
if(res.status==200){
  if(res.data.message){
sessionStorage.clear()
setTimeout(() => {
  navigate('/login')
}, 2500);
  }
 
toast.success("profile updated succesfully")
setmodalstatus(false)
}
  }
else{
toast.warning("username required")
}
}
  return (
    <>
    <button className='text-xl rounded text-white bg-blue-900 p-2' onClick={()=>setmodalstatus(true)}><FontAwesomeIcon icon={faPenToSquare}/>EDIT</button>
{/* modal */}
   { modalstatus&&
    <div className='relative z-10'>
  <div className='bg-gray-500/75 fixed inset-0'>
<div  className='flex items-center justify-center min-h-screen '>
  <div style={{height:'450px',width:'700px'}} className='bg-white rounded-2xl'>

{/* header */}

<div className='bg-black fixes -10 text-white flex items-center justify-between p-2'>
<h1>User Details</h1>
<button onClick={()=>setmodalstatus(false)}><FontAwesomeIcon icon={faXmark}/></button>

</div>
{/* model body */}
<div className='rounded bg-blue-100 p-5 flex justify-center items-center flex-col'>
<input onChange={(e)=>handleFileUpload(e)} type="file" id='userpic' className='hidden' />
<label htmlFor="userpic">
 
 {
  existingDp==""?
   <img src={preview?preview:"https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png"} style={{height:'100px',width:'100px',borderRadius:'50%'}} alt="" />
   :
   existingDp?.startsWith("https://lh3.googleusercontent.com")?
    <img src={preview?preview:existingDp} style={{height:'100px',width:'100px',borderRadius:'50%'}} alt="" />
    :
     <img src={preview?preview:`${axiosInstance.defaults.baseURL}/uploads/${existingDp}`} style={{height:'100px',width:'100px',borderRadius:'50%'}} alt="" />
 }
</label>
<FontAwesomeIcon icon={faPen} className='bg-yellow-500 p-1 text-white'style={{marginLeft:'50px',marginTop:'-25px'}}/>
{
  !imageFile&&<div className='text-amber-700 mt-3 text-sm'>*only upload image files</div>
}
<div className='w-full mt-3'>
  <input value={userDetails.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} type="text" placeholder='username' className='bg-white p-2 w-full rounded'/>

</div>
<div className='w-full mt-3'>
  <input  value={userDetails.password} onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})} type="password" placeholder='New password' className='bg-white p-2 w-full rounded'/>

</div>
<div className='w-full mt-3'>
  <input  value={userDetails.cpassword} onChange={(e)=>checkPasswordMatch(e.target.value)} type="password" placeholder='Confirm password' className='bg-white p-2 w-full rounded'/>

</div>
{
  !passrdMatch&&
  <div className='text-yellow-700'>password and confirm password must be same</div>
}
<div className='w-full mt-3'>
  <input  value={userDetails.bio} onChange={(e)=>setUserDetails({...userDetails,bio:e.target.value})} type="text" placeholder='bio' className='bg-white p-2 w-full rounded'/>

</div>

</div>
{/* modal footer */}
<div className='bg-gray-200 p-3 w-full flex'>
  <button onClick={resetProfileForm} type='button' className='bg-yellow-500 text-white rounded px-3 py-2'>RESET</button>
  <button type='button' className='bg-green-500 text-white rounded px-3 py-2 ms-3'onClick={handleUpdate}>UPDATE</button>


</div>
  </div>

</div>
  </div>
    </div>
    }
    
    </>
  )
}

export default Edit