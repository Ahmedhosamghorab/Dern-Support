import { useState, createContext, useContext } from "react";
import Cookies from "js-cookie";

export const UserContext = createContext();

export default function UserProvider({ children }) {
    const [userData, setUserData] = useState({ name: "", role: "", id: "" });

    const setData = (name, id, role) => {
        setUserData({ name, id, role });
    };

    return (
        <UserContext.Provider value={{ userData, setData }}>
            {children}
        </UserContext.Provider>
    );
}
