import SaveButton from "./SaveButton";
import { useNoteList } from "../context/NoteListContext";
import { IoMdSettings } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";

const Header = ({ openSettings }) => {
  const { functions: { addNote }, saveNotes } = useNoteList();

  return (
    <header className="flex gap-4 items-center">
      <h1 className="font-bold text-3xl mr-auto">My Notes</h1>

      <SaveButton onClick={() => saveNotes()} />

      <button className="menu-btn btn-dark"
        onClick={openSettings}
      ><IoMdSettings size={24}/></button>

      <button className="menu-btn btn-acc max-md:fixed z-20 bottom-12 max-sm:bottom-6 right-12 max-sm:right-6"
        onClick={() => addNote()}
      ><FaPlus size={24} /></button>

    </header>
  )
}

export default Header