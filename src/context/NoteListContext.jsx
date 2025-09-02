import { createContext, useContext, useState } from "react";
import { useLocalStorage } from "../hooks/useStorage";

export const NoteListContext = createContext();

const getNewNote = (title, content, colorId) => {
  return {
    id: new Date().getTime(),
    title: title || "",
    content: content || "",
    colorId: colorId || 0,
  }
}

export default function NoteListProvider({ children }) {
  const [savedNotes, setSavedNotes] = useLocalStorage(
    "notes", 
    [getNewNote("New Note", "This is a new note.")]
  );
  const [noteList, setNoteList] = useState(savedNotes);

  // Note Functions

  const addNote = (colorId = 0) => {
    const newNote = getNewNote(colorId=colorId);
    setNoteList(prev => [...prev, newNote]);
  }

  const deleteNote = (noteId) => {
    if (!noteId) return;
    setNoteList(prev => prev.filter(({ id }) => id !== noteId));
  }

  const changeNoteColor = (noteId, colorId) => {
    if (!noteId) return;
    setNoteList(prev => prev.map(note => {
      if (note.id === noteId) return {...note, colorId};
      return note;
    }));
  }

  const updateNote = (noteId, field, val) => {
    if (!noteId || !["title", "content"].includes(field)) return;

    setNoteList(prev => prev.map(note => {
      if (note.id === noteId) return {...note, [field]: val};
      return note
    }));
  }

  // Save Function
  const saveNotes = () => {
    setSavedNotes(noteList);
  }

  const getFormatted = () => {
    saveNotes();
    return noteList.reduce((a, c) => a + `${c.title}\n${c.content}\n\n`, "");
  }

  // Return
  const returnVal = {
    noteList,
    functions: {
      addNote,
      deleteNote,
      changeNoteColor,
      updateNote,
    },
    saveNotes,
    getFormatted
  }

  return (
    <NoteListContext.Provider value={returnVal}>
      {children}
    </NoteListContext.Provider>
  )
}