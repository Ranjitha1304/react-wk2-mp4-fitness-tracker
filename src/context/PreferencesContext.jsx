import { createContext, useContext, useState } from "react";

const PreferencesContext = createContext();

export const PreferencesProvider = ({ children }) => {
  const [theme, setTheme] = useState("light"); // light | dark
  const [units, setUnits] = useState("metric"); // metric | imperial

  return (
    <PreferencesContext.Provider value={{ theme, setTheme, units, setUnits }}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => useContext(PreferencesContext);
