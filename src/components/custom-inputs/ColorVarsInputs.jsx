import { useState } from "react"


const ColorVarsInputs = ({ colors, updateColors }) => {
  
  return (
    <div className="grid sm:grid-cols-2 gap-2">
      {colors?.map(color => (
        <label key={color.id} className="flex gap-2 items-center rounded border-borders border py-1 px-2">
          <span>{color.name}</span>
          <input type="color"
            value={color.value}
            onChange={(e) => updateColors(color.id, e.target.value)}
            className="cursor-pointer"
          />
        </label>
      ))}
    </div>
  )
}

export default ColorVarsInputs