import { ArrowLeftEndOnRectangleIcon, ArrowRightEndOnRectangleIcon, ChartPieIcon, HomeIcon, TicketIcon, UserGroupIcon } from "@heroicons/react/24/outline";
import { Link, useLocation, useNavigate } from "react-router";
import { Menu } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { useContext, useEffect } from "react";
import { AsideToggler } from "../contexts/AsideTogglerContext";
import { Logout } from "../utils/api/auth";

export default function Aside({isAdmin}) {
  console.log(isAdmin)
  const { toggler } = useContext(AsideToggler);
  const navigate = useNavigate()

  const logout = () => {
   Logout(navigate) 
  }
  const sidebarClass = toggler
    ? "-translate-x-[100%] "
    : " translate-x-0 "; // Translate back to 0 when toggler is false
 
  const location = useLocation()
  
  return (
    <aside
     style={{position:"fixed"}} className={`transition ${sidebarClass} z-100 fixed   max-md:absolute   duration-500 ease-in-out md:w-[15vw] md:translate-x-0  h-[100vh] bg-gray-800`}
    >
      {/* Home Link */}
      <div>
      <div className="relative">
        <Link to={"/"} className={` ${location.pathname == "/" ? "bg-gray-700" : ""}  text-white flex p-2.5 items-center hover:bg-gray-700`}>
          <HomeIcon className="size-5 text-white" />
          <span className="text-white ml-4 font-bold">Home</span>
        </Link>
      </div>
      {/* Charts Section */}
   { isAdmin &&  <div>
      <Link to={"/charts"} className={` ${location.pathname == "/charts" ? "bg-gray-700" : ""}  text-white flex p-2.5 items-center hover:bg-gray-700`}>
      <ChartPieIcon className="size-5 text-white" />
          <span className="text-white ml-4 font-bold">Charts</span>
        </Link>
      </div>}

      {/* Manage Users Dropdown */}{isAdmin &&
      <div >
        <Menu as="div" className="relative flex-col flex text-left">
          {/* Dropdown Button */}
          <Menu.Button className="flex w-full items-center p-2.5 rounded-md bg-gray-800 hover:bg-gray-700">
            <UserGroupIcon className="size-5 text-white" />
            <span className="text-white ml-4 font-bold">Manage Users</span>
            <ChevronDownIcon aria-hidden="true" className="size-5 text-white ml-auto" />
          </Menu.Button>

          {/* Dropdown Menu */}
          <Menu.Items
            className="left-0 mt-2  w-[100%] rounded-md bg-gray-800 text-white shadow-lg ring-1 ring-black/5 
            focus:outline-none transition transform scale-95 opacity-0 data-[headlessui-state=open]:scale-100 data-[headlessui-state=open]:opacity-100"
          >
            <div className="py-2">
              <Menu.Item>
                {({ active }) => (
                  <Link
                  to={"/users"}
                    className={`block px-4 py-2 text-sm ${active ? "bg-gray-700" : ""}`}
                  >
                    View Users
                  </Link>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <Link
                  to={"/adduser"}
                    className={`block px-4 py-2 text-sm ${active ? "bg-gray-700" : ""}`}
                  >
                    Add User
                  </Link>
                )}
              </Menu.Item>
    
            </div>
          </Menu.Items>
        </Menu>
      </div>}
      <div>
      <div >
        <Menu as="div" className="relative flex-col flex text-left">
          {/* Dropdown Button */}
          <Menu.Button className="flex w-full items-center p-2.5 rounded-md bg-gray-800 hover:bg-gray-700">
            <TicketIcon className="size-5 text-white" />
            <span className="text-white ml-4 font-bold">Manage Tickets</span>
            <ChevronDownIcon aria-hidden="true" className="size-5 text-white ml-auto" />
          </Menu.Button>

          {/* Dropdown Menu */}
          <Menu.Items
            className="left-0 mt-2  w-[100%] rounded-md bg-gray-800 text-white shadow-lg ring-1 ring-black/5 
            focus:outline-none transition transform scale-95 opacity-0 data-[headlessui-state=open]:scale-100 data-[headlessui-state=open]:opacity-100"
          >
            <div className="py-2">
              <Menu.Item>
                {({ active }) => (
                  <Link
                  to={"/tickets"}
                    className={`block px-4 py-2 text-sm ${active ? "bg-gray-700" : ""}`}
                  >
                    View Tickets
                  </Link>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <Link
                  to={"/open-ticket"}
                    className={`block px-4 py-2 text-sm ${active ? "bg-gray-700" : ""}`}
                  >
                    Add ticket
                  </Link>
                )}
              </Menu.Item>
    
            </div>
          </Menu.Items>
        </Menu>
      </div>
      
      </div>
      <div>
      <button onClick={logout} className={`  text-white flex p-2.5 items-center hover:bg-gray-700`}>
      <ArrowLeftEndOnRectangleIcon className="size-5 text-white" />
          <span className="text-white ml-4 font-bold">Logout</span>
        </button>
      </div>
      </div>
    </aside>
  );
}
