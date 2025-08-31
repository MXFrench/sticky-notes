import fontData from "./fontData";
const { getFamily } = fontData();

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
    colorVariables: [
      ["--background", "#ffffff"],
      ["--text", "#242424"],
      ["--borders", "#CECECE"],
      ["--btn-bg-dk", "#384153"],
      ["--btn-bg-pr", "#22B8DB"],
      ["--btn-bg-acc", "#1C7595"],
      ["--btn-text", "#F3F4F6"],
      ["--delete", "#F6666A"],
    ],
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
  },
  {
    name: "wood",
    backgroundStyles: {
      backgroundImage: "url('https://images.unsplash.com/32/Mc8kW4x9Q3aRR3RkP5Im_IMG_4417.jpg?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      backgroundSize: "cover",
      color: "#ffffff",
      fontFamily: getFamily("Roboto"),
    },
    colorVariables: [
      ["--background", "#6a615c"],
      ["--text", "#ffffff"],
      ["--borders", "#bca294"],
      ["--btn-bg-dk", "#3c2e26"],
      ["--btn-bg-pr", "#409b70"],
      ["--btn-bg-acc", "#409b8f"],
      ["--btn-text", "#ffffff"],
      ["--delete", "#ffb3b5"],
    ],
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
  },
];

export default themes;