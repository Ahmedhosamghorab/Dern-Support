import { createContext ,useState , } from "react";

export const AsideToggler = createContext()
export function TogglerProvider({ children }) {
    const [toggler, setToggler] = useState(true); // State for theme
  
    const toggleToggler = () => {
      setToggler(toggler === true ? false : true);
    };
    return (
      <AsideToggler.Provider value={{ toggler, toggleToggler }}>
        {children}
      </AsideToggler.Provider>
    );
  }