import { Disclosure, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { BellIcon, QueueListIcon, SunIcon } from '@heroicons/react/24/outline'
import { useContext } from 'react'
import { AsideToggler } from '../contexts/AsideTogglerContext'
import { UserContext } from '../contexts/UserContext'
export default function Navbar() {
    const { toggleToggler} = useContext(AsideToggler)
  return (
    <Disclosure as="nav" className="dark:bg-gray-800 sticky top-0 z-200 ">
      <div className="w-full px-4"> {/* Added small padding */}
        <div className="relative flex h-16 items-center justify-between">
          {/* Left Side - Logo */}
          <div className="flex items-center">
            <button className='size-5 md:hidden text-white' onClick={()=>{toggleToggler()}}><QueueListIcon></QueueListIcon>
            </button>
            <div className="text-white">Dern-Support</div>
          </div>

          {/* Right Side - Icons & Profile */}
          <div className="flex items-center space-x-4"> {/* Adds spacing between items */}
            <button
              type="button"
              className="rounded-full bg-gray-800 p-2 text-gray-400 hover:text-white focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
            >
              <BellIcon aria-hidden="true" className="size-6" />
            </button>
            <button
              type="button"
              className="rounded-full bg-gray-800 p-2 text-gray-400 hover:text-white focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
            >
              <SunIcon aria-hidden="true" className="size-6" />
            </button>

            {/* Profile dropdown */}
            <Menu as="div" className="relative">
              <div>
                <MenuButton className="flex rounded-full bg-gray-800 text-sm focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                  <img
                    alt=""
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    className="size-8 rounded-full"
                  />
                </MenuButton>
              </div>
              <MenuItems
                className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 ring-1 shadow-lg ring-black/5 transition focus:outline-none"
              >
                <MenuItem>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Your Profile
                  </a>
                </MenuItem>
                <MenuItem>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Settings
                  </a>
                </MenuItem>
                <MenuItem>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Sign out
                  </a>
                </MenuItem>
              </MenuItems>
            </Menu>
          </div>
        </div>
      </div>
    </Disclosure>
  )
}
