import axios from "axios";
import Cookies from 'js-cookie';  // ✅ Import this at the top

async function Register(data , setError , setSuccessMsg ){
    try{
        const response = await axios.post("http://127.0.0.1:8000/api/register" , data)
        setSuccessMsg(response.data.message)
        return response
    }catch(error){
        if(error.response){          
            setError(error.response.data.message.email[0])
        }
    }
}

async function Login(data,setLoginErr , setData , navigate){
    try{
        const response = await axios.post("http://127.0.0.1:8000/api/login" , data)

        const {name,role,id} = response.data.user
        setData(name,role,id)
        if(response.data.token){
            Cookies.set('access_token', response.data.token, { expires: 7, path: '/' });
        }
        navigate("/")

        return response
    }catch(error){
        if(error.response){              
             setLoginErr(error.response.data.message)
        }else if(error.response.status === 500){
             setLoginErr("Try Again Later")
        }
    }

}
async function Logout(navigate) {
    const token = Cookies.get("access_token")
   try{
    const response = await axios.post(
        "http://127.0.0.1:8000/api/logout",
        {},  
        { headers: { Authorization: `Bearer ${token}` } } 
    );
    Cookies.remove("access_token")
    navigate("/login")
   }catch(error){
    if(error.response){
        // console.log(error.response.status)
    }
   }    
}
async function fetchuserdata(setUserData){
    const token = Cookies.get("access_token")
    const response  =  await axios.post(
        "http://127.0.0.1:8000/api/user-data",
        {},  
        { headers: { Authorization: `Bearer ${token}` } } 
    );
    setUserData(response.data.user)
    return response
}
export {Register , Login , Logout , fetchuserdata}