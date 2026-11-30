import { useEffect, useState } from "react";

const useDebounce=(value,delay)=>{
const [debouncevalue,setdebouncevalue]=useState(value)

useEffect(() => {
const timer=setTimeout(()=>{
    setdebouncevalue(value)
},delay);
return ()=>clearTimeout(timer)
}, [value,delay])

return debouncevalue

}
export default useDebounce