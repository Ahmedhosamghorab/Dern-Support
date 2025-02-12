import { useState, useEffect } from "react";
import { featchOne } from "../../utils/api/usersApi";
import UserdataRow from "../../components/userdataRow";
import Loader from "../../components/Loader";
import { useParams } from "react-router";
import TicketCard from "../../components/Cards/TicketCard";

export default function User() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [status, setStatus] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(""); // الحالة المختارة

  useEffect(() => {
    featchOne(id, setUser, setStatus, setTickets);

  }, [id]);

  if (user === null) {
    return <Loader />;
  } else if (status === 404) {
    return (
      <div className="flex">
        <div className="w-[85vw] max-md:w-full bg-black min-h-screen p-5 relative max-md:left-0 left-[15%]">
          <h1 className="text-white text-center font-bold text-3xl mb-5">
            No User Found
          </h1>
        </div>
      </div>
    );
  }

  const groupedTickets = tickets.reduce((acc, ticket) => {
    const status = ticket.ticket_status;
    if (!acc[status]) {
      acc[status] = [];
    }
    acc[status].push(ticket);
    return acc;
  }, {});

  const filteredTickets = selectedStatus
    ? groupedTickets[selectedStatus] || []
    : tickets;

  return (
    <div className="flex">
      <div className="w-[85vw] max-md:w-full bg-black min-h-screen p-5 relative max-md:left-0 left-[15%]">
        <h1 className="text-white text-center font-bold text-3xl mb-5">User</h1>
        <table className="w-full border-collapse shadow-lg rounded-xl overflow-hidden">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Email</th>
            </tr>
          </thead>
          <tbody className="text-white divide-y divide-gray-700">
            <UserdataRow {...user} />
          </tbody>
        </table>

        {/* Tickets Section */}
        <div className="mt-8">
          <h2 className="text-white text-center font-bold text-2xl mb-5">
            Tickets
          </h2>

          {/* Dropdown لتصفية التذاكر */}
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
                <TicketCard key={ticket.id} {...ticket} email = {user.email} />
              ))}
            </div>
          ) : (
            <p className="text-white text-center">No tickets found for this user.</p>
          )}
        </div>
      </div>
    </div>
  );
}
