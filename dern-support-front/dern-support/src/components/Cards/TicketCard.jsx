import { useState } from "react";
import { updateTicketStatus } from "../../utils/api/tickets";
import { Link } from "react-router";
import User from "../../pages/Dashboard/User";

export default function TicketCard({
  id,
  ticket_header,
  ticket_type,
  ticket_body,
  ticket_status,
  created_at,
  email,
  user_id
}) {
  const data = {email , user_id , ticket_id : id}
  const [selectedStatus, setSelectedStatus] = useState(""); // الحالة المختارة
  const [ref , setRef] = useState();
  const updateStatus =async () => {
    if (!selectedStatus) {
      alert("Please select a status before updating!"); // عرض خطأ إذا لم يتم اختيار حالة
      return;
    }
    const status = {
        "ticket_status" : selectedStatus
    }
    await updateTicketStatus(id, status );

  };

  return (
    <div className="bg-gray-800 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-lg font-bold mb-2">{ticket_header}</h3>
      <p className="text-sm text-gray-400 mb-4">{ticket_body}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm">
          Type: {ticket_type}
        </span>
        <span
          className={`px-3 py-1 rounded-full text-sm ${
            ticket_status === "opened"
              ? "bg-blue-500"
              : ticket_status === "in progress"
              ? "bg-yellow-500"
              : ticket_status === "canceled"
              ? "bg-red-500"
              : "bg-green-500"
          }`}
        >
          Status: {ticket_status}
        </span>
      </div>
   {email &&    <p className="text-sm text-gray-400">
        Email: {email}
      </p>}
      {user_id &&    <p className="text-sm text-gray-400">
        User ID: {user_id}
      </p>}
      <p className="text-sm text-gray-400">
        Created At: {new Date(created_at).toLocaleString()}
      </p>

      {/* Select and Button */}
      <div className="flex flex-col items-center p-1 w-full">
        <select
          className="bg-gray-800 mb-2 w-[50%] p-2 rounded border border-gray-600"
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="">Select Status</option>
          <option value="done">Done</option>
          <option value="in progress">In Progress</option>
          <option value='canceled'>Canceled</option>
          <option value="opened">Opened</option>
        </select>
        <button
          className="bg-violet-600 rounded w-[50%] p-2 text-white hover:bg-violet-700 transition"
          onClick={updateStatus}
        >
          Edit
        </button>
        <Link to={"/chat"} state={data} className="bg-black rounded mt-1 text-center w-[50%] p-2 text-violet hover:bg-violet-700 transition">Chat</Link>
      </div>
    </div>
  );
}
