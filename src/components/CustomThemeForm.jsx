import { useCustomTheme } from "../hooks/useCustomContext";
import ThemeBgSelect from "./ThemeBgSelect";
import FontFamSelect from "./custom-inputs/FontFamSelect";
import CssBorderInput from "./custom-inputs/CssBorderInput";
import CssBoxShadowInput from "./custom-inputs/CssBoxShadowInput";
import NoteColorSelector from "./custom-inputs/NoteColorSelector";
import CustomThemePreview from "./previews/CustomThemePreview";
import CssBorderRadiusInput from "./custom-inputs/CssBorderRadiusInput";
import ColorVarsInputs from "./custom-inputs/ColorVarsInputs";
import ColorVarsPreview from "./previews/ColorVarsPreview";

const CustomThemeForm = () => {
  const { draft, set } = useCustomTheme();

  return (
    <section className='h-full px-4 py-6 overflow-y-auto font-sans text-text'>
      <section className='max-w-[50rem] mx-auto grid gap-8'>

        <h2 className='heading-2'>Create Your Custom Theme</h2>

        {/* Background */}
        <section className="form-section">
          <h3 className="heading-3">Background</h3>
          <ThemeBgSelect />
        </section>

        {/* Font */}
        <section className="form-section">
          <h3 className="heading-3">Font</h3>
          <FontFamSelect
            value={draft?.backgroundStyles?.fontFamily}
            onChange={(e) => set.backgroundStyle("fontFamily", e.target.value)}
          />
          <label className="block-label">
            <span>Text Color</span>
            <input type="color" className="block-color-input"
              value={draft?.backgroundStyles?.color}
              onChange={(e) => set.backgroundStyle("color", e.target.value)}
            />
          </label>
          <p className="text-lg p-2 bg-borders/25 rounded border border-borders"
            style={{
              fontFamily: draft?.backgroundStyles?.fontFamily,
              color: draft?.backgroundStyles?.color,
              backgroundColor: draft?.backgroundStyles?.backgroundColor
            }}
          >This is some example text!</p>
        </section>

        {/* Note Styles */}
        <section className="form-section">
          <h3 className="heading-3">Note Styles</h3>

          <section className="form-sub-section">

            {/* Font Family */}
            <FontFamSelect
              value={draft?.noteSectionStyles?.fontFamily}
              onChange={(e) => set.noteSectionStyle("fontFamily", e.target.value)}
            />

            {/* Text Color */}
            <label className="half-label">
              <span>Text Color</span>
              <input type="color"
                className="w-full cursor-pointer"
                value={draft?.noteSectionStyles?.color}
                onChange={(e) => set.noteSectionStyle("color", e.target.value)}
              />
            </label>

            {/* Border */}
            <CssBorderInput
              value={draft?.noteStyles?.border}
              onChange={(val) => set.noteStyle("border", val)}
            />

            {/* Shadow */}
            <CssBoxShadowInput
              value={draft?.noteStyles?.boxShadow}
              onChange={(val) => set.noteStyle("boxShadow", val)}
            />

            {/* Border Radius */}
            <label className="half-label">
              <span>Border Radius</span>
              <CssBorderRadiusInput
                value={draft?.noteStyles?.borderRadius}
                onChange={(val) => set.noteStyle("borderRadius", val)}
              />
            </label>

          </section>
          
          {/* Note Colors */}
          <section className="grid grid-4">
            <NoteColorSelector
              colors={draft?.noteColors}
              updateColors={set.noteColor}
            />
          </section>

          {/* Sticky Note Preview */}
          <section className="form-section">
            <h3 className="heading-3">Note Preview</h3>
            <CustomThemePreview />
          </section>

          {/* Color Vars */}
          <section className="form-section">
            <h3 className="heading-3">Color Vars</h3>
            <p className="italic text-sm">Customize the colors used on buttons and such</p>
            <ColorVarsInputs colors={draft?.colorVariables} updateColors={set.colorVariable} />
          </section>

          {/* Color Vars Preview */}
          <section className="form-section">
            <h3 className="heading-3">Color Vars Preview</h3>
            <ColorVarsPreview />
          </section>

        </section>

      </section>
    </section>
  )
}

export default CustomThemeForm