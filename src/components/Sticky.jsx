import ColorMenu from "./menus/ColorMenu";
import DeleteMenu from "./menus/DeleteMenu";
import useToggle from "../hooks/useToggle";
import { useNoteList } from "../hooks/useCustomContext";
import { IoMdColorPalette } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import { useTheme } from "../hooks/useCustomContext";

const Sticky = ({note}) => {
  const { theme } = useTheme();

  const { functions: {
    deleteNote,
    updateNote,
  } } = useNoteList();

  const [colorMenu, toggleColorMenu] = useToggle();
  const [deleteMenu, toggleDeleteMenu] = useToggle();

  return (
    <article className="sticky-note aspect-1/1 w-full grid grid-rows-[auto_1fr] overflow-hidden relative transition"
    style={{
      ...theme?.noteStyles,
      backgroundColor: theme?.noteColors[note?.colorId],
    }}>
      <header className="py-2 px-4 text-center leading-none text-xl bg-black/15 grid grid-cols-[auto_1fr_auto] font-bold">
        
        {/* Open color menu button */}
        <button className="cursor-pointer opacity-50 hover:opacity-100 transition"
          onClick={() => toggleColorMenu(true)}
        ><IoMdColorPalette /></button>

        {/* Note title input */}
        <input className="outline-0 text-center w-full"
          placeholder="Note Title"
          value={note.title}
          onChange={(e) => updateNote(note.id, "title", e.target.value)}
        />

        {/* Open delete menu button */}
        <button className="cursor-pointer opacity-50 hover:opacity-100 transition"
          onClick={() => toggleDeleteMenu(true)}
        ><MdDelete /></button>

      </header>

      {/* Note content textarea */}
      <textarea className="py-2 px-4 resize-none outline-0 h-full text-lg"
        placeholder="Jot this down..."
        value={note.content}
        onChange={(e) => updateNote(note.id, "content", e.target.value)}
      />

      {/* Menus */}

      {colorMenu && <ColorMenu note={note} closeMenu={() => toggleColorMenu(false)} /> }

      {deleteMenu && <DeleteMenu closeMenu={() => toggleDeleteMenu(false)} 
        deleteFunc={() => deleteNote(note.id)} />}

    </article>
  )
}

export default Sticky
