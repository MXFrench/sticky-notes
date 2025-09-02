import Header from "./components/Header";
import AllNotes from "./components/dashboard/AllNotes";
import SettingsPopup from "./components/SettingsPopup";
import useToggle from "./hooks/useToggle";
import NoteListProvider from "./context/NoteListContext";
import { useTheme } from "./hooks/useCustomContext";

function App() {
  const { theme } = useTheme();
  const [settingsOpen, toggleSettings] = useToggle();
  
  return (
    <NoteListProvider>
      <main className="h-screen w-full overflow-y-auto py-12 px-8 bg-background text-text" style={theme?.backgroundStyles}>
        <div className="mx-auto max-w-[100rem] grid gap-8">
          <Header openSettings={() => toggleSettings(true)} />

          <AllNotes />
        </div>
      </main>
      
      {settingsOpen && <SettingsPopup close={() => toggleSettings(false)} /> }
    </NoteListProvider>
  )
}

export default App;