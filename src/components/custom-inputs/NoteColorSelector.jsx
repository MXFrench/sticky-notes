import React from 'react'

const NoteColorSelector = ({ colors, updateColors }) => {
  return (
    <div className="grid grid-cols-6 gap-4">
      {colors.map((color, index) => (
        <div className="aspect-square relative" key={index}>
          <label className="size-full block rounded cursor-pointer border border-borders"
            style={{backgroundColor: color}}
          >
            <input type="color"
              className='size-0'
              value={color}
              onChange={(e) => updateColors(index, e.target.value)}
            />
          </label>
        </div>
      ))}
    </div>
  )
}

export default NoteColorSelector