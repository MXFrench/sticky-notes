export default function () {
  const loadedFonts = [
    {
      name: "Alumni Sans Pinstripe",
      fontFamily: `"Alumni Sans Pinstripe", sans-serif`,
    },
    {
      name: "Asimovian",
      fontFamily: `"Asimovian", sans-serif`,
    },
    {
      name: "Atma",
      fontFamily: `"Atma", system-ui`,
    },
    {
      name: "Bangers",
      fontFamily: `"Bangers", system-ui`,
    },
    {
      name: "Cactus Classical Serif",
      fontFamily: `"Cactus Classical Serif", serif`,
    },
    {
      name: "Caesar Dressing",
      fontFamily: `"Caesar Dressing", system-ui`,
    },
    {
      name: "Carrois Gothic SC",
      fontFamily: `"Carrois Gothic SC", sans-serif`,
    },
    {
      name: "Dancing Script",
      fontFamily: `"Dancing Script", cursive`,
    },
    {
      name: "DM Serif Text",
      fontFamily: `"DM Serif Text", serif`,
    },
    {
      name: "Doto",
      fontFamily: `"Doto", sans-serif`,
    },
    {
      name: "Englebert",
      fontFamily: `"Englebert", cursive`,
    },
    {
      name: "Funnel Display",
      fontFamily: `"Funnel Display", sans-serif`,
    },
    {
      name: "Geo",
      fontFamily: `"Geo", sans-serif`,
    },
    {
      name: "Give You Glory",
      fontFamily: `"Give You Glory", cursive`,
    },
    {
      name: "Google Sans Code",
      fontFamily: `"Google Sans Code", monospace`,
    },
    {
      name: "Indie Flower",
      fontFamily: '"Indie Flower", cursive',
    },
    {
      name: "Inspiration",
      fontFamily: `"Inspiration", cursive`,
    },
    {
      name: "Inter",
      fontFamily: `"Inter", sans-serif`,
    },
    {
      name: "Kirang Haerang",
      fontFamily: `"Kirang Haerang", system-ui`,
    },
    {
      name: "Lacquer",
      fontFamily: `"Lacquer", system-ui`,
    },
    {
      name: "Lavishly Yours",
      fontFamily: `"Lavishly Yours", cursive`,
    },
    {
      name: "Londrina Shadow",
      fontFamily: `"Londrina Shadow", sans-serif`,
    },
    {
      name: "Lugrasimo",
      fontFamily: `"Lugrasimo", cursive`,
    },
    {
      name: "Meddon",
      fontFamily: `"Meddon", cursive`,
    },
    {
      name: "Megrim",
      fontFamily: `"Megrim", system-ui`,
    },
    {
      name: "Monomaniac One",
      fontFamily: `"Monomaniac One", cursive`,
    },
    {
      name: "Montserrat",
      fontFamily: `"Montserrat", sans-serif"`,
    },
    {
      name: "Nanum Myeongjo",
      fontFamily: `"Nanum Myeongjo", serif`,
    },
    {
      name: "Open Sans",
      fontFamily: `"Open Sans", sans-serif`,
    },
    {
      name: "Orbitron",
      fontFamily: `"Orbitron", sans-serif`,
    },
    {
      name: "Parisienne",
      fontFamily: `"Parisienne", cursive`,
    },
    {
      name: "Puppies Play",
      fontFamily: `"Puppies Play", cursive`,
    },
    {
      name: "Roboto",
      fontFamily: '"Roboto", sans-serif',
    },
    {
      name: "Rubik Bubbles",
      fontFamily: `"Rubik Bubbles", system-ui`,
    },
    {
      name: "Rubik Dirt",
      fontFamily: `"Rubik Dirt", system-ui`,
    },
    {
      name: "Rubik Vinyl",
      fontFamily: `"Rubik Vinyl", system-ui`,
    },
    {
      name: "Sansation",
      fontFamily: `"Sansation", sans-serif`,
    },
    {
      name: "Story Script",
      fontFamily: `"Story Script", sans-serif`,
    },
    {
      name: "Stylish",
      fontFamily: `"Stylish", cursive`,
    },
    {
      name: "Sue Ellen Francisco",
      fontFamily: `"Sue Ellen Francisco", cursive`,
    },
    {
      name: "Syne Mono",
      fontFamily: `"Syne Mono", monospace`,
    },
    {
      name: "Trade Winds",
      fontFamily: `"Trade Winds", system-ui`,
    },
    {
      name: "Ubuntu",
      fontFamily: `"Ubuntu", cursive`,
    },
    {
      name: "UnifrakturMaguntia",
      fontFamily: `"UnifrakturMaguntia", cursive`,
    },
    {
      name: "WindSong",
      fontFamily: `"WindSong", cursive`,
    },
    {
      name: "Zain",
      fontFamily: `"Zain", sans-serif`,
    },
    {
      name: "ZCOOL KuaiLe",
      fontFamily: `"ZCOOL KuaiLe", sans-serif`,
    },
  ];

  const getFamily = (fontName) => {
    const foundFont = loadedFonts.filter((font) => fontName === font.name);
    if (foundFont.length === 0) return "";
    return foundFont[0].fontFamily;
  }

  return { loadedFonts, getFamily }
}