const borderTypes = [
  "dotted",
  "dashed",
  "solid",
  "double",
  "groove",
  "ridge",
  "inset",
  "outset",
];

// 0px solid #000000

const parseBorder = (border) => {
  const bits = border.split(" ");
  return bits.map(bit => bit.split("px").join(""));
}

const unParseBorder = (borderArr) => {
  const pxAdded = borderArr.map((bit, i) => i === 0 ? `${bit}px` : bit);
  return pxAdded.join(" ");
}

const CssBorderInput = ({ value, onChange }) => {
  const borderVals = parseBorder(value);
  const [width, style, color] = borderVals;

  const updateBorder = (id, newVal) => {
    const updatedArr = borderVals.map((val, i) => id === i ? newVal : val);
    onChange(unParseBorder(updatedArr));
  }

  return (
    <div className="flex flex-wrap items-center gap-2 border border-borders px-2 py-1 rounded">
      <p>Border: </p>

      <label className="border border-borders bg-borders/25 rounded px-2 flex items-center gap-1">
        <span className="font-bold text-xs">Width</span>
        <input type="number"
          className="w-12 py-1 px-1 text-center outline-0 focus-visible:ring-2 ring-btn-bg-pr transition rounded"
          value={width}
          onChange={(e) => updateBorder(0, e.target.value)}
          placeholder="px"
        />
      </label>
      
      <label className="border border-borders bg-borders/25 rounded px-2 flex items-center gap-1">
        <span className="font-bold text-xs">Style</span>
        <select className="p-1 outline-0 focus-visible:ring-2 ring-btn-bg-pr transition rounded cursor-pointer"
          value={style}
          onChange={(e) => updateBorder(1, e.target.value)}
        >
          {borderTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </label>

       <label className="border border-borders rounded px-1 flex items-center gap-1">
        <span className="font-bold text-xs">Color</span>
        <input type="color"
          className="cursor-pointer"
          value={color}
          onChange={(e) => updateBorder(2, e.target.value)}
        />
      </label>

    </div>
  )
}

export default CssBorderInput