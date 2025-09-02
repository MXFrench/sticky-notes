import fontData from "../../lib/fontData";
const { loadedFonts } = fontData();

const FontFamSelect = ({value, onChange}) => {
  return (
    <select className="p-2 border border-borders rounded outline-0 focus-visible:ring-2 focus-visible:ring-btn-bg-acc transition cursor-pointer"
      value={value}
      onChange={onChange}
    >
      {loadedFonts.map(({ name, fontFamily }) => (
        <option key={name} value={fontFamily}
          style={{ fontFamily: fontFamily }}
        >{name}</option>
      ))}
    </select>
  )
}

export default FontFamSelect