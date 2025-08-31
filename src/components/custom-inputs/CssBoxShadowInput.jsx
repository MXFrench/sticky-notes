const parseShadow = (shadow) => {
  const bits = shadow.split(" ");
  const pxRemoved = bits.map(bit => bit.split("px").join(""));
  return pxRemoved;
}

const unParseShadow = (shadowArr) => {
  const pxAdded = shadowArr.map((bit, i) => i === 4 ? bit : `${bit}px`);
  return pxAdded.join(" ");
}

const BoxShadowInput = ({ value, onChange }) => {
  const shadowVals = parseShadow(value);
  const [x, y, blur, spread, color] = shadowVals;

  const updateShadow = (id, newVal) => {
    const updatedArr = shadowVals.map((val, i) => id === i ? newVal : val);
    onChange(unParseShadow(updatedArr));
  }

  return (
    <div className="flex flex-wrap items-center gap-2 border border-borders px-2 py-1 rounded">
      <p>Shadow: </p>

      <label className="border border-borders bg-borders/25 rounded px-2 flex items-center gap-1">
        <span className="font-bold text-xs">X</span>
        <input type="number"
          className="w-12 py-1 px-1 text-center outline-0 focus-visible:ring-2 ring-btn-bg-pr transition rounded"
          value={x}
          onChange={(e) => updateShadow(0, e.target.value)}
          placeholder="px"
        />
      </label>

      <label className="border border-borders bg-borders/25 rounded px-2 flex items-center gap-1">
        <span className="font-bold text-xs">Y</span>
        <input type="number"
          className="w-12 py-1 px-1 text-center outline-0 focus-visible:ring-2 ring-btn-bg-pr transition rounded"
          value={y}
          onChange={(e) => updateShadow(1, e.target.value)}
          placeholder="px"
        />
      </label>

      <label className="border border-borders bg-borders/25 rounded px-2 flex items-center gap-1">
        <span className="font-bold text-xs">Blur</span>
        <input type="number"
          className="w-12 py-1 px-1 text-center outline-0 focus-visible:ring-2 ring-btn-bg-pr transition rounded"
          value={blur}
          onChange={(e) => updateShadow(2, e.target.value)}
          placeholder="px"
        />
      </label>

      <label className="border border-borders bg-borders/25 rounded px-2 flex items-center gap-1">
        <span className="font-bold text-xs">Spread</span>
        <input type="number"
          className="w-12 py-1 px-1 text-center outline-0 focus-visible:ring-2 ring-btn-bg-pr transition rounded"
          value={spread}
          onChange={(e) => updateShadow(3, e.target.value)}
        />
      </label>

      <label className="border border-borders rounded px-1 flex items-center gap-1">
        <span className="font-bold text-xs">Color</span>
        <input type="color"
          className="cursor-pointer"
          value={color}
          onChange={(e) => updateShadow(4, e.target.value)}
        />
      </label>
    </div>
  )
}

export default BoxShadowInput