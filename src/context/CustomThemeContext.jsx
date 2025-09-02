import { createContext, useState } from "react";
import { useLocalStorage } from "../hooks/useStorage";
import fontData from "../lib/fontData";
const { loadedFonts } = fontData();

export const CustomThemeContext = createContext();

const noteColorsTemplate = ["#FCF29C", "#F57272", "#58F8CB", "#67ABFD", "#9A91FF", "#C5AAF7"];
const colorVarsTemplate = [
  {
    id: "--background",
    name: "Background Color",
    value: "#ffffff",
  },
  {
    id: "--text",
    name: "Text Color",
    value: "#242424",
  },
  {
    id: "--borders",
    name: "Borders Color",
    value: "#CECECE",
  },
  {
    id: "--btn-bg-dk",
    name: "Button Dark Background",
    value: "#384153",
  },
  {
    id: "--btn-bg-pr",
    name: "Button Primary Background",
    value: "#22B8DB",
  },
  {
    id: "--btn-bg-acc",
    name: "Button Accent Background",
    value: "#1C7595",
  },
  {
    id: "--btn-text",
    name: "Button Text Color",
    value: "#F3F4F6",
  },
  {
    id: "--delete",
    name: "Some Red Color",
    value: "#F6666A",
  },
];
const defaultCustomTheme = {
  name: "custom",
  backgroundStyles: {
    fontFamily: loadedFonts[0].fontFamily,
    color: "#242424",
    backgroundColor: "#EEEEEE",
  },
  noteSectionStyles: {
    fontFamily: loadedFonts[0].fontFamily,
    color: "#000000",
  },
  noteStyles: {
    borderRadius: "4px",
    boxShadow: "0 0 0 0 #000000",
    border: "0px solid #C7C7C7",
  },
  noteColors: noteColorsTemplate,
  colorVariables: colorVarsTemplate,
}

export default function CustomThemeProvider({ children }) {
  const [customTheme, setCustomTheme] = useLocalStorage("customTheme", defaultCustomTheme);
  const [draft, setDraft] = useState(customTheme);

  const getSetFunc = (objName) => {
    // Creates a function to set fields based on field, value, and object name,
    // then returns a setField function based on objName
    const setField = (field, value, objName) => {
      setDraft(prev => ({
        ...prev,
        [objName]: {
          ...prev[objName],
          [field]: value,
        }
      }));
    }
    return (field, value) => setField(field, value, objName);
  }

  const setNoteColor = (index, value) => {
    setDraft(prev => ({
      ...prev,
      noteColors: prev.noteColors.map((n, i) => (i === index) ? value : n),
    }));
  }

  const setColorVariable = (id, value) => {
    setDraft(prev => ({
      ...prev,
      colorVariables: prev.colorVariables.map((n) => (n.id === id) ? ({...n, value: value}) : n),
    }));
  }

  const set = {
    backgroundStyle: getSetFunc("backgroundStyles"),
    noteSectionStyle: getSetFunc("noteSectionStyles"),
    noteStyle: getSetFunc("noteStyles"),
    noteColor: setNoteColor,
    colorVariable: setColorVariable,
  }

  const saveDraft = () => {
    setCustomTheme(draft);
  }

  const setBgStyles = (bgStyleObj) => {
    setDraft(prev => ({
      ...prev,
      backgroundStyles: {
        fontFamily: prev.backgroundStyles.fontFamily,
        color: prev.backgroundStyles.color,
        ...bgStyleObj,
      }
    }));
  }

  const getVarVal = (id) => {
    const chosenVar = draft.colorVariables.filter(col => id === col.id)[0];
    return chosenVar.value;
  }

  const returnVal = {
    draft,
    set,
    setBgStyles,
    saveDraft,
    getVarVal,
  }

  return (
    <CustomThemeContext.Provider value={returnVal}>
      {children}
    </CustomThemeContext.Provider>
  )
}