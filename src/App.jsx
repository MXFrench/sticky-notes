import { useLocalStorage } from "./hooks/useStorage";
import themes from "./lib/themes";
import { useEffect } from "react";
import SettingsPopup from "./components/SettingsPopup";
import AllNotes from "./components/dashboard/AllNotes";
import NoteListProvider from "./context/NoteListContext";
import useToggle from "./hooks/useToggle";
import Header from "./components/Header";
import { useTheme } from "./context/ThemeContext";

function App() {
  const { theme } = useTheme();
  // const [theme, setTheme] = useLocalStorage("theme", themes[0]);
  const [settingsOpen, toggleSettings] = useToggle();

  // const saveTheme = (themeName) => {
  //   const selectedTheme = themes.filter(t => t.name === themeName)[0];
  //   setTheme(selectedTheme);
  // }

  // const setCustomTheme = (themeData) => {
  //   // setTheme(themeData);
  //   toggleSettings(false);
  // }
  
  return (
    <NoteListProvider>
      <main className="min-h-screen py-12 px-8 bg-background text-text" style={theme?.backgroundStyles}>
        <div className="mx-auto max-w-[100rem] grid gap-8">
          <Header openSettings={() => toggleSettings(true)} />

          <AllNotes />
        </div>
      </main>
      
      {/* {settingsOpen && <SettingsPopup close={() => toggleSettings(false)} saveTheme={saveTheme} currentTheme={theme} setCustomTheme={setCustomTheme} /> } */}
    </NoteListProvider>
  )
}

export default App;