import { MdDelete } from "react-icons/md";
import { MdCancel } from "react-icons/md";

const DeleteMenu = ({ closeMenu, deleteFunc }) => {
  return (
    <div className="absolute w-full bg-background bottom-0 right-0 left-0 py-3 px-4 border-t border-t-borders shadow-[0_-.125rem_.5rem_rgba(0,0,0,.05)]">
      <p className="text-center font-bold mb-2 text-text">Delete this note?</p>
      <div className="flex justify-between">
        <button className="cursor-pointer flex items-center gap-1 px-1 border border-borders rounded-sm text-delete transition hover:bg-delete/5"
          onClick={deleteFunc}
        ><MdDelete /> Yes, Delete</button>
        <button className="cursor-pointer flex items-center gap-1 px-1 border border-borders rounded-sm text-text transition hover:bg-borders/25"
          onClick={closeMenu}
        ><MdCancel /> No, Cancel</button>
      </div>
    </div>
  )
}

export default DeleteMenu