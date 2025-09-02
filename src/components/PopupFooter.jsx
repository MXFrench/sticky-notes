import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useCustomTheme, useTheme } from "../hooks/useCustomContext"
import useToggle from "../hooks/useToggle";
import DownloadButton from "./DownloadButton";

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
    <footer className="px-2 py-3 border-t border-borders flex justify-center gap-4 flex-wrap">
      <button className="px-4 py-2 text-btn-text bg-btn-bg-dk hover:bg-btn-bg-acc cursor-pointer transition rounded leading-none"
        onClick={closePage}
      >Cancel</button>

      <button className="px-4 py-2 text-btn-text bg-btn-bg-pr hover:bg-btn-bg-acc cursor-pointer transition rounded leading-none"
        onClick={() => {
          saveDraft();
          setTheme(draft);
          closePage();
        }}
      >Save Theme</button>

      <button className="px-4 py-2 text-btn-text bg-btn-bg-dk/75 hover:bg-btn-bg-dk cursor-pointer transition rounded leading-none"
        onClick={saveFunc}
      >
        {saving ? (
          <AiOutlineLoading3Quarters size={16} className="animate-spin" />
        ) : (
          "Save Draft"
        )}
      </button>

      <DownloadButton
        textOutput={JSON.stringify(draft, null, 2)}
        fileName={"custom-theme.txt"}
        className="px-4 py-2 text-btn-text bg-btn-bg-acc/75 hover:bg-btn-bg-acc cursor-pointer transition rounded leading-none"
      >Export Draft</DownloadButton>
    </footer>
  )
}

export default PopupFooter