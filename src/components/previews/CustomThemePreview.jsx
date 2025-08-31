import { useEffect, useState } from 'react'
import { getBlackWhite } from "../../lib/functions";

const CustomThemePreview = ({ fields, noteColors, bgStyles }) => {
  const [curCol, setCurCol] = useState(0);

  return (
    <section className="w-full rounded border border-borders p-4 grid gap-3 place-content-center"
      style={{
        fontFamily: fields.nFontFam,
        color: fields.nTxtCol,
        ...bgStyles,
      }}
    >
      {/* Mock Sticky */}
      <article className="aspect-1/1 bg-gray-100 max-w-[20rem] grid grid-rows-[auto_1fr] overflow-hidden relative transition"
        style={{
          borderRadius: `${fields.nBorderRad}px`,
          boxShadow: fields.nShadow,
          backgroundColor: noteColors[curCol],
          border: fields.nBorder,
        }}
      >
        <header className="py-2 px-4 text-center leading-none text-xl bg-black/15 font-bold">
          Note Title
        </header>
        <p className="py-2 px-4 h-full text-lg">Lorem ipsum dolor sit amet consectetur adipisicing elit. Est nisi odio, temporibus quidem voluptas modi unde, fugit eveniet velit doloribus atque nihil facilis reiciendis inventore facere sequi harum delectus adipisci.</p>
      </article>
      
      {/* Note Color Chooser */}
      <h4 className='font-bold text-xl text-text' style={{color: getBlackWhite(bgStyles.backgroundColor)}}>Choose Note Color:</h4>
      <div className="grid grid-cols-6 gap-2 sm:gap-4">
        {noteColors.map((col, i) => (
          <button key={`${col}${i}`} className={`aspect-square cursor-pointer rounded border border-borders transition ${curCol === i && "ring-2 ring-btn-bg-pr/50"}`}
            style={{
              backgroundColor: noteColors[i],
            }}
            onClick={() => setCurCol(i)}
          ></button>
        ))}
      </div>
    </section>
  )
}

export default CustomThemePreview