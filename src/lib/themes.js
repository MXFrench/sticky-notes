import fontData from "./fontData";
const { getFamily } = fontData();
import flowersBg from "../assets/flowersBg.jpg";

const themes = [
  {
    name: "default",
    backgroundStyles: {
      backgroundImage: "radial-gradient(#E5E5E5 .125rem, transparent 0)",
      backgroundColor: "#ffffff",
      backgroundSize: "1.75rem 1.75rem",
      color: "#242424",
      fontFamily: getFamily("Indie Flower"),
    },
    noteSectionStyles: {
      fontFamily: getFamily("Indie Flower"),
      color: "#242424",
    },
    noteStyles: {
      borderRadius: ".25rem",
      boxShadow: "0 .25rem .5rem -.25rem rgba(0,0,0,.25)",
    },
    noteColors: [
      "#FFF0B5", "#FFDBD6", "#DAFFC8", "#C7FFFB", "#C1D2FF", "#CFC1FF",
    ],
    colorVariables: [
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
    ],
  },
  {
    name: "wood",
    backgroundStyles: {
      backgroundImage: "url('https://images.unsplash.com/32/Mc8kW4x9Q3aRR3RkP5Im_IMG_4417.jpg?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      backgroundSize: "cover",
      color: "#ffffff",
      fontFamily: getFamily("Roboto"),
    },
    noteSectionStyles: {
      fontFamily: getFamily("Roboto"),
      color: "#242424",
    },
    noteStyles: {
      boxShadow: "0 .7rem .75rem -.35rem rgba(0,0,0,.5)",
    },
    noteColors: [
      "#ffffff", "#F6CCAA", "#A9DEC1", "#A4D2E0", "#CECECE", "#C6A7D5",
    ],
    colorVariables: [
      {
        id: "--background",
        name: "Background Color",
        value: "#6a615c",
      },
      {
        id: "--text",
        name: "Text Color",
        value: "#ffffff",
      },
      {
        id: "--borders",
        name: "Borders Color",
        value: "#bca294",
      },
      {
        id: "--btn-bg-dk",
        name: "Button Dark Background",
        value: "#3c2e26",
      },
      {
        id: "--btn-bg-pr",
        name: "Button Primary Background",
        value: "#409b70",
      },
      {
        id: "--btn-bg-acc",
        name: "Button Accent Background",
        value: "#409b8f",
      },
      {
        id: "--btn-text",
        name: "Button Text Color",
        value: "#ffffff",
      },
      {
        id: "--delete",
        name: "Some Red Color",
        value: "#ffb3b5",
      },
    ],
  },
  {
    "name": "midnight",
    "backgroundStyles": {
      "fontFamily": "\"Asimovian\", sans-serif",
      "color": "#ffffff",
      "backgroundColor": "#171717"
    },
    "noteSectionStyles": {
      "fontFamily": "\"Geo\", sans-serif",
      "color": "#000000"
    },
    "noteStyles": {
      "borderRadius": "4px",
      "boxShadow": "0px 5px 24px 10px #4d4d4d",
      "border": "2px double #000000"
    },
    "noteColors": [
      "#fdfecd",
      "#feb4b4",
      "#b3ffc2",
      "#add2ff",
      "#cbc7ff",
      "#ffffff"
    ],
    "colorVariables": [
      {
        "id": "--background",
        "name": "Background Color",
        "value": "#292929"
      },
      {
        "id": "--text",
        "name": "Text Color",
        "value": "#ffffff"
      },
      {
        "id": "--borders",
        "name": "Borders Color",
        "value": "#707070"
      },
      {
        "id": "--btn-bg-dk",
        "name": "Button Dark Background",
        "value": "#e3e3e3"
      },
      {
        "id": "--btn-bg-pr",
        "name": "Button Primary Background",
        "value": "#ffc2fa"
      },
      {
        "id": "--btn-bg-acc",
        "name": "Button Accent Background",
        "value": "#befefa"
      },
      {
        "id": "--btn-text",
        "name": "Button Text Color",
        "value": "#000000"
      },
      {
        "id": "--delete",
        "name": "Some Red Color",
        "value": "#ff8a8e"
      }
    ]
  },
  {
    "name": "flowers",
    "backgroundStyles": {
      "fontFamily": "\"Dancing Script\", cursive",
      "color": "#323232",
      "backgroundImage": `url("${flowersBg}")`,
      "backgroundSize": "cover",
      "backgroundPosition": "center"
    },
    "noteSectionStyles": {
      "fontFamily": "\"Nanum Myeongjo\", serif",
      "color": "#2e282a"
    },
    "noteStyles": {
      "borderRadius": "10px",
      "boxShadow": "0px 0px 24px -8px #a3a09e",
      "border": "4px solid #ffffff"
    },
    "noteColors": [
      "#f6f0ec",
      "#fee1e9",
      "#eafed2",
      "#c2e0f5",
      "#cdfed3",
      "#feefbe"
    ],
    "colorVariables": [
      {
        "id": "--background",
        "name": "Background Color",
        "value": "#f5f0ec"
      },
      {
        "id": "--text",
        "name": "Text Color",
        "value": "#4d4d4d"
      },
      {
        "id": "--borders",
        "name": "Borders Color",
        "value": "#707070"
      },
      {
        "id": "--btn-bg-dk",
        "name": "Button Dark Background",
        "value": "#697d4a"
      },
      {
        "id": "--btn-bg-pr",
        "name": "Button Primary Background",
        "value": "#c59c07"
      },
      {
        "id": "--btn-bg-acc",
        "name": "Button Accent Background",
        "value": "#ed8aa0"
      },
      {
        "id": "--btn-text",
        "name": "Button Text Color",
        "value": "#ffffff"
      },
      {
        "id": "--delete",
        "name": "Some Red Color",
        "value": "#b43c40"
      }
    ]
  }
];

export default themes;