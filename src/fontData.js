export default function () {
  const loadedFonts = [
    {
      name: "Indie Flower",
      fontFamily: '"Indie Flower", cursive',
    },
    {
      name: "Roboto",
      fontFamily: '"Roboto", sans-serif',
    }
  ];

  const getFamily = (fontName) => {
    const foundFont = loadedFonts.filter((font) => fontName === font.name);
    if (foundFont.length === 0) return "";
    return foundFont[0].fontFamily;
  }

  return { loadedFonts, getFamily }
}