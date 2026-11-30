import axios from "axios";
const axiosInstance=axios.create({
    baseURL:'https://bookstore-w853.onrender.com',
    // timeout:5000
})
// req interceptor handling token append to headers

axiosInstance.interceptors.request.use(
    (config)=>{
      const token=sessionStorage.getItem("token")
      if(token){
        config.headers.Authorization=`Bearer ${token}`
      }
      return config
    },
    (error)=>{
   return Promise.reject(error)
    }
)
// response interceptor global common error

axiosInstance.interceptors.response.use(


    (response)=>{
        return response
    },
    (error)=>{
        if(error.response){
            const status=error.response.status
            if(status==401){
                console.log("user already exists...pleaselogin");
                
            }
            else if(status==404){
                console.log("api not found");
                
            }
            else if(status==500){
                console.log("server error!!");
                
            }
            else if(error.request){
              return error.request
                
            }
            else{
                console.log("error:"+ error.message);
                
            }
            return Promise.reject(error)
        }
    }
)
export default axiosInstance