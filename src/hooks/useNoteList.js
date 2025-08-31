import { useState } from "react";

export default function (defaultNotes) {
  const [noteList, setNoteList] = useState(defaultNotes);

  const addNote = (colorId) => {
    const newNote = {
      id: new Date().getTime(),
      title: "",
      content: "",
      colorId: colorId,
    }
    setNoteList((prev) => [...prev, newNote]);
  }

  const deleteNote = (noteId) => {
    if (!noteId) return;
    setNoteList((prev) => prev.filter(({id}) => id !== noteId));
  }

  const changeNoteColor = (noteId, colorId) => {
    if (!noteId) return;
    setNoteList((prev) => prev.map(note => {
      if (note.id === noteId) {
        return {
          ...note,
          colorId: colorId,
        }
      } else {
        return note
      }
    }));
  }

  const updateNote = (noteId, field, val) => {
    if (!noteId || !["title", "content"].includes(field)) return;

    setNoteList((prev) => prev.map(note => {
      if (note.id === noteId) {
        return {
          ...note,
          [field]: val,
        }
      } else {
        return note;
      }
    }));
  }

  return [noteList, {
    addNote,
    deleteNote,
    changeNoteColor,
    updateNote,
  }];
}