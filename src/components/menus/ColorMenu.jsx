import { FaCheck } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

// THEME_CONTEXT_UPDATE

const colors = [ // replace this with getting colors from theme context
  "#FFF0B5", "#FFDBD6", "#DAFFC8", "#C7FFFB", "#C1D2FF", "#CFC1FF",
];

const changeColor = () => { // Also replace with func from theme context
  console.log("Change color");
}

const ColorMenu = ({ note, closeMenu }) => {
  return (
    <div className="absolute max-w-full top-2 left-0 right-0 bg-background rounded py-2 px-3 shadow-lg border border-borders flex gap-2 flex-wrap">
      {colors.map((color, index) => (
        <button key={color}
          className='size-6 rounded-full cursor-pointer border border-borders grid place-content-center'
          style={{backgroundColor: color}}
          onClick={() => changeColor(note.id, index)}
        >
          {note.colorId === index && (
            <FaCheck size={12} />
          )}
        </button>
      ))}
      <button
        className='text-text size-6 rounded-full cursor-pointer border border-text hover:bg-gray-500/10 grid place-content-center'
        onClick={closeMenu}
      >
        <IoClose />
      </button>
    </div>
  )
}

export default ColorMenu