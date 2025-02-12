import { useNavigate } from "react-router";
import LineChart from "../../components/Charts/Line";
import PieChart from "../../components/Charts/Pie";
import DetailsSection from "../../sections/DetailsSection";
import LatestusersSection from "../../sections/latestusersSection";

export default function Dashboard_Home(){
    const navigate = useNavigate()
    return(
        <div className="flex">
        <div className="w-[85vw] max-md:w-full bg-black min-h-screen p-5 relative max-md:left-0 left-[15%]">
        <h1 className="text-white text-center font-bold text-3xl mb-5">Home</h1>
        {/* Grid Section */}
        <div className="grid grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5 mb-8">
        <DetailsSection></DetailsSection>
  </div>
  {/* Table Section */}
        <h1 className="text-white text-center font-bold text-3xl mb-5">Latest Users 😍😍</h1>
        <div className="overflow-x-auto ">
      <LatestusersSection></LatestusersSection>
          <div className="text-center">
          <button onClick={()=>{navigate("/users")}} className="bg-violet-800 w-60 cursor-pointer my-5 text-white font-bold py-2 px-4 rounded">Show More</button>   
          </div>
          <h1 className="text-white text-center font-bold text-3xl mb-5">Charts</h1>
          </div>
          <div className="grid grid-cols-2 max-lg:grid-cols-1">
            <LineChart></LineChart>
            <PieChart></PieChart>
          </div>
          <div className="text-center">
                <button onClick={()=>{navigate("/charts")}} className="bg-violet-800 w-60 cursor-pointer my-5 text-white font-bold py-2 px-4 rounded">Show More</button>   
          </div>
      </div>
        </div>
    )
}  