import axios from "axios";
import Cookies from "js-cookie";
async function fetchchat(user_id , setMesages , ticket_id){
    console.log(ticket_id)
    const token = Cookies.get("access_token")
    
    try{
        const response = await axios.post("http://127.0.0.1:8000/api/chat-messages",{user_id : user_id , ticket_id},{ headers: { Authorization: `Bearer ${token}` } })
        setMesages(response.data.messages)
        console.log(response)
        return response

    }catch(error){
        if(error.response){
            console.log(error.response)
        }
    }
}
async function  sendmessage(user_id , message , ticket_id) {
    const token = Cookies.get("access_token")
    const response = await axios.post("http://127.0.0.1:8000/api/send-message",{receiver_id : user_id , message , ticket_id},{ headers: { Authorization: `Bearer ${token}` } })
    console.log(response)

    
}
export {fetchchat , sendmessage}