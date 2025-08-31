import { useState } from "react";
import { IoMdColorPalette } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import ColorMenu from "./menus/ColorMenu";
import DeleteMenu from "./menus/DeleteMenu";

const Sticky = ({ note, functions, noteStyles, noteColors }) => {
  const { id, title, content, colorId } = note;
  const { deleteNote, changeNoteColor, updateNote } = functions;

  const [colorMenuOpen, setColorMenuOpen] = useState(false);
  const [deleteMenuOpen, setDeleteMenuOpen] = useState(false);

  return (
    <article className="sticky-note aspect-1/1 w-full grid grid-rows-[auto_1fr] overflow-hidden relative transition"
      style={noteStyles}
    >
      <header className="py-2 px-4 text-center leading-none text-xl bg-black/15 grid grid-cols-[auto_1fr_auto] font-bold">
        <button className="cursor-pointer opacity-50 hover:opacity-100 transition"
          onClick={() => setColorMenuOpen(true)}
        >
          <IoMdColorPalette />
        </button>

        <input className="outline-0 text-center w-full"
          placeholder="Note Title"
          value={title}
          onChange={(e) => {
            updateNote(id, "title", e.target.value);
          }}
        />

        <button className="cursor-pointer opacity-50 hover:opacity-100 transition"
          onClick={() => setDeleteMenuOpen(true)}
        >
          <MdDelete />
        </button>
      </header>

      <textarea className="py-2 px-4 resize-none outline-0 h-full text-lg"
        placeholder="Jot this down..."
        value={content}
        onChange={(e) => {
          updateNote(id, "content", e.target.value);
        }}
      />

      {colorMenuOpen && (
        <ColorMenu 
          colors={noteColors}
          changeColor={changeNoteColor}
          noteId={id}
          curColId={colorId}
          closeMenu={() => setColorMenuOpen(false)}
        />
      )}

      {deleteMenuOpen && (
        <DeleteMenu
          closeMenu={() => setDeleteMenuOpen(false)}
          deleteFunc={() => deleteNote(id)}
        />
      )}
    </article>
  )
}

export default Sticky
