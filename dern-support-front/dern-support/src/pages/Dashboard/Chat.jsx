import { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router";
import { fetchchat, sendmessage } from "../../utils/api/chats";
import Loader from "../../components/Loader";
import { fetchuserdata } from "../../utils/api/auth";
import echo from "../../utils/sockets/echo";

const subscribeToChannel = (userData, user_id, isSubscribed, setMessages ,ticket_id) => {
  if (userData && userData.id && !isSubscribed.current) {
    console.log("my id"+userData.id)
    console.log("friend id"+user_id)
    console.log("ticket"+ticket_id)

    echo.private(`chat.${userData.id}.${user_id}.${ticket_id}`)
      .listen("SendMessage", (e) => {
        console.log(e)
        setMessages((prevMessages) => [...prevMessages, e.message]);
      });

    echo.private(`chat.${user_id}.${userData.id}.${ticket_id}`)
      .listen("SendMessage", (e) => {
        console.log(e)

        setMessages((prevMessages) => [...prevMessages, e.message]);
      });

    isSubscribed.current = true;
  }
};

export default function Chat() {
  const location = useLocation();
  const email = location.state.email;
  const ticket_id = location.state.ticket_id;

  const user_id = location.state.user_id;
  const [messages, setMessages] = useState([]);
  const [userData, setUserData] = useState(null);
  const [msg, setMsg] = useState("");
  const isSubscribed = useRef(false);

  // إنشاء مرجع للعنصر الذي يحتوي على الرسائل
  const messagesEndRef = useRef(null);

  const sendMsg = () => {
    if (msg.trim() === "") {
      alert("Please enter a message.");
      return;
    }
    sendmessage(user_id, msg , ticket_id );
    setMsg("");
  };
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]); 

  useEffect(() => {
    fetchuserdata(setUserData);
    fetchchat(user_id, setMessages , ticket_id);
  }, [user_id]);

  useEffect(() => {
    if (userData) {
      subscribeToChannel(userData, user_id, isSubscribed, setMessages , ticket_id);
    }
  }, [userData, user_id]);

  if (messages === null || userData === null) {
    return <Loader />;
  }

  return (
    <div className="flex">
      <div className="w-[85vw] max-md:w-full bg-black min-h-screen relative max-md:left-0 left-[15%]">
        <div className="bg-black text-white p-5 flex justify-center max-md:w-full max-md:left-0 items-center fixed top-10 left-[15%] w-[85vw] z-10 shadow-lg">
          <h1 className="text-center font-bold text-1xl">{email}</h1>
        </div>

        <div className="pt-20 p-5 pb-24 min-h-screen rounded flex flex-col overflow-y-auto">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.sender_id === userData.id ? "justify-end" : "justify-start"
              } mb-3`}
            >
              <div
                className={`max-w-[75%] p-3 rounded-lg ${
                  message.sender_id === userData.id
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-gray-700 text-white rounded-bl-none"
                }`}
              >
                <p>{message.message}</p>
                <span className="text-xs text-gray-400 block text-right mt-1">
                  {new Date(message.created_at).toLocaleString()}
                </span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="bg-black p-3 w-[85vw] max-md:w-[100vw] max-md:left-0 flex items-center justify-between border-t-2 border-gray-700 fixed bottom-0 left-[15%] z-20">
          <input
            type="text"
            placeholder="Type a message"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            className="w-[85%] p-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 border-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            className="ml-2 w-[14%] p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-300"
            onClick={sendMsg}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}