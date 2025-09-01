import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { CustomThemeContext } from "../context/CustomThemeContext";
import { NoteListContext } from "../context/NoteListContext";

export function useCustomTheme() {
  return useContext(CustomThemeContext);
}

export function useNoteList() {
  return useContext(NoteListContext);
}

export function useTheme() {
  return useContext(ThemeContext);
}