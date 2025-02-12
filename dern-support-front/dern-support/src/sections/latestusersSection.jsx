import { useEffect, useState } from "react"
import Loader from "../components/Loader"
import UserdataRow from "../components/userdataRow"
import { fetchlatestusers } from "../utils/api/usersApi"

export default function LatestusersSection(){
  const [users , setUsers] = useState(null)
  const [status , setStatus] = useState(null)
    useEffect(()=>{
      fetchlatestusers(setUsers,setStatus)
    },[])
    if(users === null){
      return <Loader></Loader>
    }
    if(status === 200){
      return<table className="w-full border-collapse shadow-lg rounded-xl overflow-hidden">
      <thead className="bg-gray-800 text-white">
        <tr className="">
          <th className="px-4 py-2">id</th>
          <th className="px-4 py-2">Name</th>
          <th className="px-4 py-2">Role</th>
          <th className="px-4 py-2">Email</th>
        </tr>
      </thead>
      <tbody className="text-white divide-y divide-gray-700">
{users.map((user)=>{return <UserdataRow key={user.id}{...user}></UserdataRow>})}
      </tbody>
    </table>
    }else if(status === 404){
      return   <h1 className="text-white text-center font-bold text-3xl mb-5">There Is No Users Found !!</h1>

    }
}
