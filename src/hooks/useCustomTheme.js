import { useState } from "react"
import fontData from "../lib/fontData";
import { useLocalStorage } from "../hooks/useStorage";
const { loadedFonts } = fontData();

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

const fieldsTemplate = {
  bgFontFam: loadedFonts[0].fontFamily,
  nFontFam: loadedFonts[0].fontFamily,
  nTxtCol: "#000000",
  nBorderRad: 4,
  nShadow: "0 0 0 0 #000000",
  nBorder: "0px solid #000000",
};

const noteColorsTemplate = ["#FCF29C", "#F57272", "#58F8CB", "#67ABFD", "#9A91FF", "#C5AAF7"];

const getColVarArr = (colVar) => {
  const colVarArr = colVar.map(({ id, value }) => ([id, value]));
  return colVarArr;
}

const getColVarObj = (colVarArr) => {
  const objVar = [];
  for (let i = 0; i < colVarArr.length; i++) {
    const name = colorVarsTemplate[i].name;
    const [id, value] = colVarArr[i];
    objVar.push({id, name, value});
  }
}

const formatThemeData = (fields, noteColors, colVars, bgStyles) => {
  return {
    name: "custom",
    backgroundStyles: {
      ...bgStyles,
      fontFamily: fields.bgFontFam,
    },
    colorVariables: getColVarArr(colVars),
    noteSectionStyles: {
      fontFamily: fields.nFontFam,
      color: fields.nTxtCol,
    },
    noteStyles: {
      borderRadius: fields.nBorderRad,
      boxShadow: fields.nShadow,
      border: fields.nBorder,
    },
    noteColors: noteColors,
  }
}

const getSavedData = (data, templateName) => {
  if (templateName === "fields") {
    return {
      bgFontFam: data?.backgroundStyles?.fontFamily,
      nFontFam: data?.noteSectionStyles?.fontFamily,
      nTxtCol: data?.noteSectionStyles?.color,
      nBorderRad: data?.noteStyles?.borderRadius,
      nShadow: data?.noteStyles?.boxShadow,
      nBorder: data?.noteStyles?.border,
    }
  } else if (templateName === "noteColors") {
    return data?.noteColors;
  } else if (templateName === "colVars") {
    return getColVarObj(data?.colorVariables);
  } else if (templateName === "bgStyles") {
    return data?.backgroundStyles;
  }
}

export default function useCustomTheme() {
  const [draft, setDraft] = useLocalStorage("customTheme",
    formatThemeData(fieldsTemplate, noteColorsTemplate, colorVarsTemplate, {backgroundColor: "#ffffff"}));
    // const [fields, setFields] = useState(getSavedData(draft, "fields"));
    // const [noteColors, setNoteColors] = useState(getSavedData(draft, "fields"));
    // const [colVars, setColVars] = useState(getSavedData(draft, "colVars"));
    // const [bgStyles, setBgStyles] = useState(getSavedData(draft, "bgStyles"));
  const [fields, setFields] = useState(fieldsTemplate);
  const [noteColors, setNoteColors] = useState(noteColorsTemplate);
  const [colVars, setColVars] = useState(colorVarsTemplate);
  const [bgStyles, setBgStyles] = useState({backgroundColor: "#ffffff"});
  
  const updateFields = (field, val) => {
    setFields(prev => ({...prev, [field]: val}));
  }

  const updateNoteColors = (index, newVal) => {
    if (index > 5 || index < 0) return;
    setNoteColors(prev => prev.map((pv, i) => index === i ? newVal : pv));
  }

  const updateColVars = (varId, newVal) => {    
    setColVars(prev => prev.map(col => {
      if (col.id !== varId) return col;
      return {
        ...col,
        value: newVal,
      }
    }));
  }

  const getVarVal = (id) => {
    const chosenVar = colVars.filter(col => id === col.id)[0];
    return chosenVar.value;
  }

  const saveDraft = () => {
    // console.log(getSavedData(draft, "fields"));
    setDraft(formatThemeData(fields, noteColors, colVars, bgStyles));
  }

  const getThemeData = () => {
    saveDraft();
    return formatThemeData(fields, noteColors, colVars, bgStyles);
  }

  return {
    fields,
    noteColors,
    colVars,
    bgStyles,
    updateFields,
    updateNoteColors,
    updateColVars,
    setBgStyles,
    getVarVal,
    getThemeData,
    saveDraft,
  }
}