import CustomThemeForm from "./CustomThemeForm";
import ThemePreview from "./previews/ThemePreview";
import useToggle from "../hooks/useToggle";
import themes from "../lib/themes";
import { capitalize } from "../lib/functions";
import { useTheme } from "../hooks/useCustomContext";
import { IoMdClose } from "react-icons/io";
import CustomThemeProvider from "../context/CustomThemeContext";
import PopupFooter from "./PopupFooter";

const SettingsPopup = ({ close }) => {
  const { theme } = useTheme();
  const [customOpen, toggleCustom] = useToggle();

  return (
    <div className="fixed h-screen w-full inset-0 bg-black/75 z-100 backdrop-blur-xs py-12 px-4 max-sm:py-4 max-sm:px-2">
      {/* Close Button */}
      <button className="absolute top-4 right-4 max-sm:top-6 max-sm:text-text text-white p-2 rounded-full cursor-pointer transition hover:bg-white/15"
        onClick={close}
      ><IoMdClose /></button>

      {/* Popup screen */}
      <article className="container h-full bg-background text-text mx-auto rounded-2xl shadow-2xl grid grid-rows-[auto_1fr_auto] items-start">
        <header className="p-4 border-b border-borders flex justify-between items-center max-sm:flex-col">
          <h1 className="heading-1">Choose Theme</h1>
          <h2 className="text-md md:text-lg">Current Theme: {capitalize(theme?.name)}</h2>
        </header>
        
        {customOpen ? (
          <CustomThemeProvider>
            <CustomThemeForm />

            <PopupFooter closePage={() => toggleCustom(false)} />
          </CustomThemeProvider>
        ) : (
          <section className="h-full grid grid-cols-3 auto-rows-min max-lg:grid-cols-2 max-sm:grid-cols-1 gap-4 px-4 py-6 overflow-y-auto">
            {/* Create custom theme button */}
            <div className={`border border-borders bg-gray-100 text-gray-900 rounded-lg p-4 cursor-pointer ${theme?.name === "custom" && "ring-3 ring-btn-bg-pr"}`}
            onClick={() => toggleCustom(true)}>
              <div className="size-full flex items-center justify-center">
                <button className="font-sans text-4xl text-center cursor-pointer"
                  onClick={() => toggleCustom(true)}
                >Create a Custom Theme</button>
              </div>
            </div>

            {/* Theme previews/selectors */}
            {themes.map(currentTheme => <ThemePreview key={currentTheme.name} currentTheme={currentTheme} />)}
          </section>
        )}
      </article>
    </div>
  )
}

export default SettingsPopup
