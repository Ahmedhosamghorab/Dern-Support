import { useState, useEffect } from "react";
import { fetchallusers } from "../../utils/api/usersApi";
import UserdataRow from "../../components/userdataRow";
import Loader from "../../components/Loader";

export default function Users() {
  const [users, setUsers] = useState(null); 
  
  const [status, setStatus] = useState(null);
  const [searchQuery , setSearchQuery] = useState("")
  useEffect(() => {
    fetchallusers(setUsers, setStatus);
  }, []);
  

  // console.log(filterd)

 
  if(users === null){
        return <Loader></Loader>
  }else if(status === 404 ){
            return <div className="flex">
            <div className="w-[85vw] max-md:w-full bg-black min-h-screen p-5 relative max-md:left-0 left-[15%]">
              <h1 className="text-white text-center font-bold text-3xl mb-5">No Users Found</h1>
            </div>
          </div>
         }
         const search = (e)=>{
          setSearchQuery(e.target.value)
      
        }
        const filterd = users.filter((user)=>{
          return user.name.toLowerCase().includes(searchQuery.toLowerCase())
        })
        
        
  
  return (
    <div className="flex">
      <div className="w-[85vw] max-md:w-full  bg-black min-h-screen p-5 relative max-md:left-0 left-[15%]">
        <h1 className="text-white text-center font-bold text-3xl mb-5">Users</h1>
        <div className="w-[100%] flex flex-col items-center justify-center">
          <div className="w-[40%] max-md:w-[70%]">
          <input type="search" onChange={search} className="bg-gray-800 mb-2 rounded w-[100%] p-2  outline-0 text-white"  placeholder="Search User" />
          {filterd.length < 1 && <p className="text-red-600 text-[1em] text-center">There is No User Name Matches</p>
          }
          </div>

        </div>
        <table className="w-full border-collapse shadow-lg rounded-xl overflow-hidden">
        <thead className="bg-gray-800 text-white">
              <tr className="">
                <th className="px-4 py-2">id</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Role</th>
                <th className="px-4 py-2">Email</th>

              </tr>
            </thead>
            <tbody className="text-white divide-y divide-gray-700">
        {status === 200 && users.length > 0 && (
          filterd ? 
          filterd.map((user) => <UserdataRow key={user.id} {...user} />) :users.map((user) => <UserdataRow key={user.id} {...user} />) 
        )}
            </tbody> 
        </table> 
      </div>
    </div>
  );
}

