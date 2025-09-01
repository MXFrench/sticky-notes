import CustomThemeForm from "./CustomThemeForm";
import ThemePreview from "./previews/ThemePreview";
import useToggle from "../hooks/useToggle";
import themes from "../lib/themes";
import { capitalize } from "../lib/functions";
import { useTheme } from "../hooks/useCustomContext";
import { IoMdClose } from "react-icons/io";
import CustomThemeProvider from "../context/CustomThemeContext";

const SettingsPopup = ({ close }) => {
  const { theme } = useTheme();
  const [customOpen, toggleCustom] = useToggle();

  return (
    <div className="fixed h-screen w-full inset-0 bg-black/75 z-100 backdrop-blur-xs py-12 px-4">
      {/* Close Button */}
      <button className="absolute top-4 right-4 text-white p-2 rounded-full cursor-pointer transition hover:bg-white/15"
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
            {/* <PopupFooter /> // Needs to be created and/or renamed */}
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



          // {/* Temporary button */}
          // {/* <button className="bg-blue-500 py-2 px-4 rounded cursor-pointer hover:bg-blue-600 transition w-20 m-8 font-bold text-white"
          //   onClick={() => toggleCustom(false)}
          // >Close</button> */}
          // {/* <footer className="px-4 py-3 border-t border-borders flex justify-center gap-4">
          //   <button className="px-4 py-2 text-btn-text bg-btn-bg-dk hover:bg-btn-bg-acc cursor-pointer transition rounded leading-none"
          //     onClick={() => toggleCustom(false)}
          //   >Cancel</button>

          //   <button className="px-4 py-2 text-btn-text bg-btn-bg-pr hover:bg-btn-bg-acc cursor-pointer transition rounded leading-none"
          //     onClick={() => setCustomTheme(customTheme.getThemeData())}
          //   >Save</button>

          //   <button className="px-4 py-2 text-btn-text bg-btn-bg-dk/75 hover:bg-btn-bg-dk cursor-pointer transition rounded leading-none"
          //     onClick={() => customTheme.saveDraft()}
          //   >Save Draft</button>
          // </footer> */}