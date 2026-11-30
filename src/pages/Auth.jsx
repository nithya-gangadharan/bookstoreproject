import { faEye, faEyeSlash, faUser } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useFormik } from 'formik'
import React, { useContext, useState } from 'react'
import { googleLoginapi, loginAPI, registerAPI } from '../apis/allApi'
import { Link,useNavigate } from 'react-router-dom'
import * as Yup from 'yup'
import { toast } from 'react-toastify'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { routercontext } from '../contextAPI/RouterGuardContext'

function Auth({insideRegister}) {
  const[showpassword,setshowpassword]=useState(false)
  const {role,setrole,isauthorized,setisauthorized}=useContext(routercontext)
  
  const navigate=useNavigate()
  const formik=useFormik({
    initialValues:{
      username:"",
      email:"",
      password:""
    },
    validationSchema:Yup.object({
   username: insideRegister
  ? Yup.string().min(3,"must be atleast 3 characters").required("required")
  : Yup.string(),
      email:Yup.string().email("Invalid email").required("required"),
      password:Yup.string().required("required")
      
    }),
    onSubmit:(values,{resetForm})=>{
    // console.log(values);
    if(insideRegister){
      console.log("register api");
       handleRegister(values)
    }
    else{
      console.log("login api");
      handlelogin(values)
    }
    resetForm()
    }

  })
  const handleRegister = async(userdata)=>{
    const res = await registerAPI(userdata)
    console.log(res);
    if(res.status==200){
    toast.success("Registration successfull.....please login")
   
    }
else if(res.status==409){
toast.warning(res.response)
}
 navigate('/login')
    
  }
  const handlelogin= async(userdata)=>{
const res=await loginAPI(userdata)
console.log(res);
if(res.status==200){
  toast.success("login succesfull")
  sessionStorage.setItem("user",JSON.stringify(res.data.user))
  sessionStorage.setItem("token",res.data.token)
  setisauthorized(true)
 setTimeout(() => {
  if(res.data.user.role=='admin'){
    setrole('admin')
     navigate('/dashboard')
  }
  else{
     navigate('/')
     setrole('user')
  }
 }, 3000);
}
else{
  toast.error(res.response)
}
  }
  const handleGoogleLogin=async(credentialResponse)=>{
const {name,email,picture}=jwtDecode(credentialResponse.credential)
console.log(name,email,picture);
 const res=  await googleLoginapi({name,email,password:'GooglePassword',picture})
 
//  console.log(res);
 if(res.status==200){
  toast.success("login succesfull")
  sessionStorage.setItem("user",JSON.stringify(res.data.user))
  sessionStorage.setItem("token",res.data.token)
 setTimeout(() => {
  if(res.data.user.role=='admin'){
     navigate('/dashboard')
  }
  else{
     navigate('/')
  }
 }, 3000);
}
else{
  toast.error(res.response)
}

  }
  return (
    <div className=' w-full min-h-screen flex justify-center items-center flex-col bg-[url(logback.jpg)] bg-cover bg-top text-white'>
<div className='p-10 w-150'>
<h1 className='text-3xl text-center' style={{fontFamily:'Edu VIC WA NT Hand',fontWeight:'bold'}}>BOOK STORE</h1>

<div className='bg-black flex justify-center items-center flex-col text-white p-5 my-5 w-full'>
<div style={{height:'100px',width:'100px',borderRadius:'50%'}} className='border border-white mb-5 flex justify-center items-center'>
<FontAwesomeIcon  icon={faUser} className='text-xl'/>
</div>
<h1 className='text-2xl'>{insideRegister?'Register':'Login'}</h1>
<form onSubmit={formik.handleSubmit} action="" className='my-5'>
 { 
  insideRegister &&
  <>
  <input name='username' onChange={formik.handleChange} value={formik.values.username} className='bg-white text-black p-2 w-full rounded placeholder:gray-500 my-2' type="text" placeholder='User Name' />
  <div className='mb-3 text-yellow-400'>{formik.errors.username}</div>
  </>
  }
  <input name='email' value={formik.values.email} onChange={formik.handleChange} className='bg-white text-black p-2 w-full rounded placeholder:gray-500 my-2'  type="text" placeholder='Email' />
 <div className='mb-3 text-yellow-400'>{formik.errors.email}</div>
  <div className='w-100 relative'>
    <input name='password'value={formik.values.password} className='bg-white text-black p-2 w-full rounded placeholder:gray-500 my-2' onChange={formik.handleChange}  type={showpassword?'text':'password'} placeholder='Password'/>
    <div className='mb-3 text-yellow-400'>{formik.errors.password}</div>
 {
  !showpassword?
  <FontAwesomeIcon onClick={()=>setshowpassword(true)} icon={faEye} className='absolute right-5 top-5 text-gray-700' />
  :
  <FontAwesomeIcon onClick={()=>setshowpassword(false)} icon={faEyeSlash} className='absolute right-5 top-5 text-gray-700' />
  }

  </div>
  {
    insideRegister?
    <button type='submit' className='bg-green-700 text-white font-bold rounded p-2 w-full mt-5'>Register</button>
    :
    <button type='submit' className='bg-green-700 text-white font-bold rounded p-2 w-full mt-5'>Login</button>
  }
<p>---------------------------------or----------------------------------</p>
<GoogleLogin
  onSuccess={credentialResponse => {
    console.log(credentialResponse);
    handleGoogleLogin(credentialResponse)
  }}
  onError={() => {
    console.log('Login Failed');
  }}
/>
</form>
{
  insideRegister?
  <p>Are you already a user? <Link className='text-blue-700' to={'/login'}>Login</Link></p>
  :
  <p>Dont have an account yet? <Link className='text-blue-700' to={'/register'}>Register</Link></p>

}
</div>
</div>

    </div>
  )
}

export default Auth