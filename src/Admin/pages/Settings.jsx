
import React, { useEffect, useState } from 'react'
import Adminheader from '../component/Adminheader'
import Sidebar from '../component/Sidebar'
import { admineditApi } from '../../apis/allApi'
import axiosInstance from '../../apis/axiosInstance'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPen } from '@fortawesome/free-solid-svg-icons'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

function Settings() {
  const[userDetails,setUserDetails]=useState({id:"",username:"",password:"",cpassword:"",picture:""})
  const [existingDp,setexistingDp]=useState("")
  const [preview,setpreview]=useState("")
  const[imageFile,setImgFile]=useState(false)
  const[passrdMatch,setPassrdMatch]=useState(true)
  const navigate = useNavigate()
  const [updatesttus,setupdatestatus]=useState(false)
  useEffect(() => {
   if(sessionStorage.getItem("user")){
    const user=JSON.parse(sessionStorage.getItem("user"))
    setUserDetails({...userDetails,id:user._id,username:user.username,picture:user.picture})
    setexistingDp(user?.picture)
   }
  }, [updatesttus])

  const handleFileUpload=(e)=>{
    const imageFile=e.target.files[0]

    if(imageFile && imageFile.type.startsWith("image/")){
      setUserDetails({...userDetails,picture:imageFile})
      setpreview(URL.createObjectURL(imageFile))
      setImgFile(true)
    }
    else{
      setImgFile(false)
      toast.warning("Only image files allowed")
    }
  }

  const resetProfileForm=()=>{
    const user=JSON.parse(sessionStorage.getItem("user"))
    console.log(user)
    setUserDetails({id:user._id,username:user.username,picture:"",password:"",cpassword:""})
    setexistingDp(user?.picture)
    setpreview("")
    setPassrdMatch(true)
    setImgFile(false)
  }

  const checkPasswordMatch=(data)=>{
    setUserDetails({...userDetails,cpassword:data})
    userDetails.password==data?setPassrdMatch(true):setPassrdMatch(false)
  }

  const handleUpdate=async()=>{
    const {id,username,password,cpassword,bio,picture}=userDetails

    if(password && password!=cpassword){
      toast.warning("password and confirm password must be same")
    }
    else if(username){

      // api call

      const reqBody=new FormData()
      for(let key in userDetails){
        if(key!='picture'){
          reqBody.append(key,userDetails[key])
        }
        else{
          preview?reqBody.append("picture",picture):reqBody.append("picture",existingDp)
        }
      }

      const res=await admineditApi(id,reqBody)
      console.log(res)

      if(res.status==200){
        sessionStorage.setItem("user",JSON.stringify(res.data))
        setupdatestatus(true)
        if(res.data.message){
          sessionStorage.clear()
          setTimeout(() => {
            navigate('/login')
          }, 2500)
        }
        else{
          sessionStorage.setItem("user",JSON.stringify(res.data))
        }

        toast.success("profile updated succesfully")
      }
    }
    else{
      toast.warning("username required")
    }
  }

  return (
    <>
      <Adminheader />

      <div className="grid grid-cols-5">
        <div className="col-span-1">
          <Sidebar updatesttus={updatesttus} />
        </div>

        <div className="col-span-4">
          <h1 className='font-bold text-center text-2xl m-5'>Settings</h1>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-5 p-5'>

            {/* First column - paragraph */}
            <div className='ms-5'>
              <p className='text-justify'>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Blanditiis, maiores et, quo, suscipit veritatis rerum cum
                est id ullam ad deserunt! Saepe necessitatibus harum
                voluptatum ipsam, laboriosam doloribus repudiandae maiores.
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>

              <p className='text-justify mt-6'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptates perspiciatis maiores esse commodi inventore omnis,
                sint ad similique reprehenderit pariatur sapiente voluptatibus,
                veniam repellat quia natus delectus! Earum, explicabo saepe!
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Id consequatur, maiores blanditiis eum animi odio eaque omnis
                praesentium excepturi aliquam, nulla dolores, ea ratione quod
                iusto fugiat quas tenetur deserunt?
              </p>
            </div>

            {/* Second column - settings form */}
            <div className='flex flex-col items-center justify-center p-5 bg-blue-100 rounded'>

              <label htmlFor="bkimg" className='cursor-pointer'>
                <input onChange={(e)=>handleFileUpload(e)} type="file" id='bkimg' className='hidden' />

                {
                  existingDp==""?
                  <img src={preview?preview:"https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png"} style={{height:'100px',width:'100px',borderRadius:'50%'}} alt="" />
                  :
                  <img src={preview?preview:`${axiosInstance.defaults.baseURL}/uploads/${existingDp}`} style={{height:'100px',width:'100px',borderRadius:'50%'}} alt="" />
                }

                <FontAwesomeIcon icon={faPen} className='bg-yellow-500 p-1 text-white' style={{marginLeft:'50px',marginTop:'-25px'}}/>

                {
                  !imageFile&&<div className='text-amber-700 mt-3 text-sm'>*only upload image files</div>
                }
              </label>

              <input
                value={userDetails.username}
                onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})}
                type="text"
                className='w-full p-2 mt-4 bg-white rounded'
              />

              <input
                value={userDetails.password}
                onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})}
                type="password"
                className='w-full p-2 mt-3 bg-white rounded'
              />

              <input
                value={userDetails.cpassword}
                onChange={(e)=>checkPasswordMatch(e.target.value)}
                type="password"
                className='w-full p-2 mt-3 bg-white rounded'
              />

              {
                !passrdMatch&&
                <div className='text-yellow-700'>password and confirm password must be same</div>
              }

              <div className='flex gap-3 w-full mt-3'>
                <button onClick={resetProfileForm} className='bg-yellow-500 text-white font-bold p-2 rounded flex-1'>
                  RESET
                </button>

                <button onClick={handleUpdate} className='bg-green-700 text-white font-bold p-2 rounded flex-1'>
                  UPDATE
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Settings
