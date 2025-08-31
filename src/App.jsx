import { useLocalStorage } from "./hooks/useStorage";
import themes from "./lib/themes";
import Sticky from "./components/Sticky";
import useNoteList from "./hooks/useNoteList";
import { IoMdSettings } from "react-icons/io";
import { IoIosSave } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useEffect, useState } from "react";
import SettingsPopup from "./components/SettingsPopup";

function App() {
  const [theme, setTheme] = useLocalStorage("theme", themes[0]);
  const [savedNotes, setNotes] = useLocalStorage("notes", [
    {
      id: new Date().getTime(),
      title: "New Note",
      content: "This is a new note.",
      colorId: 0,
    }
  ]);
  const [noteList, functions] = useNoteList(savedNotes);
  const [saving, setSaving] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const saveTheme = (themeName) => {
    const selectedTheme = themes.filter(t => t.name === themeName)[0];
    setTheme(selectedTheme);
  }

  const setCustomTheme = (themeData) => {
    setTheme(themeData);

    setSettingsOpen(false);
  }

  const saveNotes = () => {
    if (saving) return;
    setSaving(true);
    setNotes(noteList);
    setTimeout(() => {
      setSaving(false);
    }, 1000);
  }

  useEffect(() => {
    theme?.colorVariables?.forEach(([varName, val]) => {
      document.documentElement.style.setProperty(varName, val);
    });
  }, [theme]);
  
  return (
    <>
      <main className="min-h-screen py-12 px-8 bg-background text-text" style={theme?.backgroundStyles}>
        <div className="mx-auto max-w-[100rem] grid gap-8">
          <header className="flex gap-4 items-center">
            <h1 className="font-bold text-3xl mr-auto">My Notes</h1>
            <button className="flex items-center justify-center cursor-pointer size-12 bg-btn-bg-dk text-btn-text hover:bg-btn-bg-acc transition shadow-xl rounded-full"
              onClick={saveNotes}>
                {saving ? (
                  <AiOutlineLoading3Quarters size={24} className="animate-spin" />
                ) : (
                  <IoIosSave size={24} />
                )}
            </button>

            <button className="flex items-center justify-center cursor-pointer size-12 bg-btn-bg-dk text-btn-text hover:bg-btn-bg-acc transition shadow-xl rounded-full"
              onClick={() => setSettingsOpen(true)}
            ><IoMdSettings size={24}/></button>

            <button className="size-12 bg-btn-bg-acc hover:bg-btn-bg-pr transition text-btn-text cursor-pointer shadow-xl rounded-full max-md:fixed z-20 bottom-12 max-sm:bottom-6 right-12 max-sm:right-6 flex items-center justify-center"
              onClick={() => functions.addNote(0)}
            >
              <FaPlus size={24} />
            </button>
          </header>

          <section className="grid gap-6 grid-cols-6 max-[100rem]:grid-cols-5 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1" style={theme?.noteSectionStyles}>
            {noteList?.map((note) => (
              <Sticky key={note?.id} 
                note={note} 
                functions={functions} 
                noteStyles={{...theme?.noteStyles, backgroundColor: theme?.noteColors[note?.colorId]}}
                noteColors={theme?.noteColors}
              />
            ))}
          </section>
        </div>
      </main>
      {settingsOpen && <SettingsPopup close={() => setSettingsOpen(false)} saveTheme={saveTheme} currentTheme={theme} setCustomTheme={setCustomTheme} /> }
    </>
  )
}

export default App;