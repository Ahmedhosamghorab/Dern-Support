
import BarChart from "../../components/Charts/Bar";
import LineChart from "../../components/Charts/Line";
import PieChart from "../../components/Charts/Pie";

export default function Charts(){
    return(
        <div className="flex">
<div className="w-[85vw] max-md:w-full bg-black min-h-screen p-5 relative max-md:left-0 left-[15%]">

<h1 className="text-white text-center font-bold text-3xl mb-5">Charts</h1>
<div className="grid grid-cols-2 max-lg:grid-cols-1">
            <LineChart></LineChart>
            <PieChart></PieChart>
            <LineChart></LineChart>
            <PieChart></PieChart>  <LineChart></LineChart>
            <PieChart></PieChart>
            <BarChart></BarChart>
          </div>

   </div>
        </div>
    )
}  