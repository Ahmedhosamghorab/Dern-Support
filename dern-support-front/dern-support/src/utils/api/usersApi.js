import axios from "axios"
async function fetchlatestusers(setUsers, setStatus) {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/dashboard/latest-users");
      setUsers(response.data["latest-users"]);
      setStatus(response.status);
      return response.data;
    } catch (error) {
      if (error.response) {
        setStatus(error.response.status);
      } else if (error.request) {
        console.error("Error request:", error.request);
      } else {
        console.error("Error message:", error.message);
      }
      setUsers([]);
      return null; 
    }
  }  
async function fetchallusers(setUsers,setStatus){
   try{
    const response = await axios.get("http://127.0.0.1:8000/api/dashboard/all-users")
    setUsers(response.data["users"])
    setStatus(response.status)
    return response.data
   }catch(error){
    if (error.response) {
        setStatus(error.response.status);
        setUsers([])
      }
   }
}
async function featchOne(id , setUser , setStatus , setTickets) {
    try{
      const response = await axios.get(`http://127.0.0.1:8000/api/dashboard/users/${id}`)
      setUser(response.data.user)
      setTickets(response.data["user_Tickets"])
      // console.log(response.data)
      return response.data
    }catch(error){
      if(error.response){
          setStatus(error.response.status)
          setUser([])
          return

      }
    }
}
export {fetchlatestusers , fetchallusers ,  featchOne}
