import { createContext, useContext, useEffect } from "react"
import { useLocalStorage } from "../hooks/useStorage";
import themes from "../lib/themes";

export const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("theme", themes[0]);

  const switchTheme = (themeName) => {
    const selectedTheme = themes.filter(t => t.name === themeName)[0];
    setTheme(selectedTheme);
  }

  const setColVars = () => {
    theme.colorVariables.forEach(({id, value}) => {
      document.documentElement.style.setProperty(id, value);
    });
  }

  useEffect(() => {
    setColVars();
  }, [theme]);

  const returnVal = {
    theme,
    switchTheme,
    setTheme,
    setColVars,
  }

  return (
    <ThemeContext.Provider value={returnVal}>
      {children}
    </ThemeContext.Provider>
  )
}