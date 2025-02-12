import { useNavigate } from "react-router";

export default function UserdataRow({id,name,email,role}){
    // const [date , time] = created_at.split("T");
    const navigate = useNavigate()
    return<>
    <tr className="bg-gray-900 hover:bg-gray-700 " onClick={()=>{navigate(`/users/${id}`)}}>
            <td className="px-4 py-2 text-center">{id}</td>
            <td className="px-4 py-2 text-center">{name}</td>
            <td className="px-4 py-2 text-center">{role}</td>
            <td className="px-4 py-2 text-center">{email}</td>
            {/* <td className="px-4 py-2 text-center">{time.split(".")[0]}</td> */}
    </tr>
    </>
}