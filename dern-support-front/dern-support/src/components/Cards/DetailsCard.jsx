export default function DetailsCard({value , title}){
    return  <div className="bg-gray-800 h-[90px] flex-col rounded-xl flex items-center justify-center text-white">
        <p>{title}</p>
        <p>{value}</p>
    </div>
}