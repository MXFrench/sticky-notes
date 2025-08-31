import { IoMdClose } from "react-icons/io";
import themes from "../lib/themes";
import ThemePreview from "./previews/ThemePreview";
import { capitalize } from "../lib/functions";
import { useState } from "react";
import CustomThemeForm from "./CustomThemeForm";
import useCustomTheme from "../hooks/useCustomTheme";

const SettingsPopup = ({ close, saveTheme, currentTheme, setCustomTheme }) => {
  const [customOpen, setCustomOpen] = useState(false);
  const customTheme = useCustomTheme();

  return (
    <div className="fixed h-screen w-full inset-0 bg-black/75 z-100 backdrop-blur-xs py-12 px-4">
      <button className="absolute top-4 right-4 text-white p-2 rounded-full cursor-pointer transition hover:bg-white/15"
        onClick={close}
      >
        <IoMdClose />
      </button>

      <article className="container h-full bg-background text-text mx-auto rounded-2xl shadow-2xl grid grid-rows-[auto_1fr_auto] items-start">
        <header className="p-4 border-b border-borders flex justify-between items-center max-sm:flex-col">
          <h1 className="heading-1">Choose Theme</h1>
          <h2 className="text-md md:text-lg">Current Theme: {capitalize(currentTheme.name)}</h2>
        </header>
        
        {customOpen ? (<>
          <CustomThemeForm customTheme={customTheme} />
          <footer className="px-4 py-3 border-t border-borders flex justify-center gap-4">
            <button className="px-4 py-2 text-btn-text bg-btn-bg-dk hover:bg-btn-bg-acc cursor-pointer transition rounded leading-none"
              onClick={() => setCustomOpen(false)}
            >Cancel</button>

            <button className="px-4 py-2 text-btn-text bg-btn-bg-pr hover:bg-btn-bg-acc cursor-pointer transition rounded leading-none"
              onClick={() => setCustomTheme(customTheme.getThemeData())}
            >Save</button>

            <button className="px-4 py-2 text-btn-text bg-btn-bg-dk/75 hover:bg-btn-bg-dk cursor-pointer transition rounded leading-none"
              onClick={() => customTheme.saveDraft()}
            >Save Draft</button>
          </footer>
        </>) : (
          <section className="h-full grid grid-cols-3 auto-rows-min max-lg:grid-cols-2 max-sm:grid-cols-1 gap-4 px-4 py-6 overflow-y-auto">
            <div className={`border border-borders bg-gray-100 text-gray-900 rounded-lg p-4 cursor-pointer ${currentTheme.name === "custom" && "ring-3 ring-btn-bg-pr"}`}
              onClick={() => setCustomOpen(true)}
            >
              <div className="size-full flex items-center justify-center">
                <h3 className="font-sans text-4xl text-center">Create a Custom Theme</h3>
              </div>
            </div>
            {themes.map(theme => <ThemePreview key={theme.name} theme={theme} selectTheme={saveTheme} currentThemeName={currentTheme.name} />)}
          </section>
        )}
      </article>
    </div>
  )
}

export default SettingsPopup