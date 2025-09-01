import { AiOutlineLoading3Quarters } from 'react-icons/ai'
import { IoIosSave } from 'react-icons/io'
import useToggle from '../hooks/useToggle';

const SaveButton = ({ onClick }) => {
  const [saving, toggleSaving] = useToggle();

  const saveFunc = () => {
    if (saving) return;
    toggleSaving(true);
    onClick();
    setTimeout(toggleSaving, 1000);
  }

  return (
    <button className="menu-btn btn-dark"
      onClick={saveFunc}>
        {saving ? (
          <AiOutlineLoading3Quarters size={24} className="animate-spin" />
        ) : (
          <IoIosSave size={24} />
        )}
    </button>
  )
}

export default SaveButton