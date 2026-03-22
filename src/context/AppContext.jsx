import { createContext, useContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [action, setAction] = useState(null);
  const [duration, setDuration] = useState(null);
  const [allAnimations, setAllAnimations] = useState([]);
  return (
    <AppContext.Provider
      value={{
        action,
        duration,
        setAction,
        setDuration,
        allAnimations,
        setAllAnimations,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
