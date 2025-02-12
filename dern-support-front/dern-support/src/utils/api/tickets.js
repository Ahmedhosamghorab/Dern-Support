import axios from "axios";
import Cookies from "js-cookie";
async function updateTicketStatus(id , status ) {
    try{
        const token = Cookies.get("access_token")
        const response = await axios.put(`http://127.0.0.1:8000/api/tickets/${id}` , status ,{ headers: { Authorization: `Bearer ${token}` } } )
        return 
    }catch(error){
        console.log(error.status)
        console.log(error.response.data.message)

    }
}
async function fetchAllTickets(setTickets){
    const token = Cookies.get("access_token")
    const response = await axios.get("http://127.0.0.1:8000/api/dashboard/tickets" , {}, { headers: { Authorization: `Bearer ${token}` } })
    setTickets(response.data.tickets)
    
}
export {updateTicketStatus , fetchAllTickets}