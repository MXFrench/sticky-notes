import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useCustomTheme, useTheme } from "../hooks/useCustomContext"
import useToggle from "../hooks/useToggle";

const PopupFooter = ({ closePage }) => {
  const { draft, saveDraft } = useCustomTheme();
  const { setTheme } = useTheme();
  const [saving, toggleSaving] = useToggle();

  const saveFunc = () => {
    if (saving) return;
    toggleSaving(true);
    saveDraft();
    setTimeout(toggleSaving, 1000);
  }

  return (
    <footer className="px-4 py-3 border-t border-borders flex justify-center gap-4">
      <button className="px-4 py-2 text-btn-text bg-btn-bg-dk hover:bg-btn-bg-acc cursor-pointer transition rounded leading-none"
        onClick={closePage}
      >Cancel</button>

      <button className="px-4 py-2 text-btn-text bg-btn-bg-pr hover:bg-btn-bg-acc cursor-pointer transition rounded leading-none"
        onClick={() => {
          setTheme(draft);
          closePage();
        }}
      >Save</button>

      <button className="px-4 py-2 text-btn-text bg-btn-bg-dk/75 hover:bg-btn-bg-dk cursor-pointer transition rounded leading-none"
        onClick={saveFunc}
      >
        {saving ? (
          <AiOutlineLoading3Quarters size={16} className="animate-spin" />
        ) : (
          "Save Draft"
        )}
      </button>
    </footer>
  )
}

export default PopupFooter