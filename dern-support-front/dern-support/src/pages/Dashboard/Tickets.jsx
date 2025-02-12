import { useEffect, useState } from "react"
import { fetchAllTickets } from "../../utils/api/tickets"
import Loader from "../../components/Loader"
import TicketCard from "../../components/Cards/TicketCard"

export default function Tickets(){
    const [tickets , setTickets] = useState(null)
    const [selectedStatus, setSelectedStatus] = useState(""); // الحالة المختارة

    useEffect(()=>{
        fetchAllTickets(setTickets)
    },[])

    
    if(tickets == null){
        return <Loader/>
    }
    const groupedTickets = tickets.reduce((acc, ticket) => {
        const status = ticket.ticket.ticket_status;
        if (!acc[status]) {
          acc[status] = [];
        }
        acc[status].push(ticket);
        return acc;
      }, {});
    
      const filteredTickets = selectedStatus
        ? groupedTickets[selectedStatus] || []
        : tickets;
    return <div className="flex">
          <div className="w-[85vw] max-md:w-full  bg-black min-h-screen p-5 relative max-md:left-0 left-[15%]">
          <div className="mt-8">
          <h2 className="text-white text-center font-bold text-2xl mb-5">
            Tickets
          </h2>

          <div className="mb-4 text-center">
          <label className="text-white mr-2">Filter by Status:</label>
            <select
              className="p-2 bg-gray-800 text-white rounded"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="">All</option>
              {Object.keys(groupedTickets).map((status) => (
                <option key={status} value={status}>
                  {status} ({groupedTickets[status].length})
                </option>
              ))}
            </select>
          </div>

     {filteredTickets.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                   {filteredTickets.map((ticket) => (
                     <TicketCard key={ticket.ticket.id} {...ticket.ticket }{...ticket.user} user_id={ticket.user.id} />
                   ))}
                   
                 </div>
               ) : (
                 <p className="text-white text-center">No tickets found for this user.</p>
               )}
        </div>
  
          </div>
        </div>
}
