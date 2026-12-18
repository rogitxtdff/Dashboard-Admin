import { useState } from "react";


function useLocalStorage(title , value) {
    const [state ,setState] = useState(()=>{

         const defaultValue = localStorage.getItem(title)

         if (!defaultValue) {
             localStorage.setItem(title,value)
         }

         return defaultValue || value
    })
    
  

    const setItem = (value)=> {
        localStorage.setItem(title,value)
        setState( value)
    }

    return [state ,setItem];
}

export default useLocalStorage