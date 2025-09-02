import { useCustomTheme } from "../hooks/useCustomContext";
import ThemeBgSelect from "./ThemeBgSelect";
import FontFamSelect from "./custom-inputs/FontFamSelect";
import CssBorderInput from "./custom-inputs/CssBorderInput";
import CssBoxShadowInput from "./custom-inputs/CssBoxShadowInput";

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
              <input type="number"
                min={0}
                className="w-full py-1 px-2 text-center outline-0 focus-visible:ring-2 ring-btn-bg-pr transition rounded"
                value={draft?.noteStyles?.borderRadius}
                onChange={(e) => set.noteStyle("borderRadius", e.target.value)}
              />
            </label>

          </section>

          <section className="grid grid-4">
            {/* NoteColorSelector */}
          </section>

        </section>

      </section>
    </section>
  )
}

export default CustomThemeForm




// {/* Background */}
//         {/* <h3 className='heading-3'>Background</h3> */}
//         {/* <ThemeBgSelect bgStyles={bgStyles} setBgStyles={setBgStyles} /> */}

//         {/* Font */}
//         {/* <h3 className="heading-3">Font Family</h3> */}
//         {/* <div className="grid gap-2">
//           <FontFamSelect
//             value={fields.bgFontFam}
//             onChange={(e) => updateFields("bgFontFam", e.target.value)}
//           />
//           <p className="text-lg p-2 bg-borders/25 rounded border border-borders" style={{fontFamily: fields.bgFontFam}}>This is some example text!</p>
//         </div> */}
        
//         {/* Note Styles */}
//         {/* <h3 className="heading-3">Note Styles</h3> */}
//         <div className="grid sm:grid-cols-2 gap-4">
//           {/* Font Family */}
//           {/* <FontFamSelect
//             value={fields.nFontFam}
//             onChange={(e) => updateFields("nFontFam", e.target.value)}
//           /> */}

//           {/* Text Color */}
//           {/* <label className="grid grid-cols-[auto_1fr] items-center gap-2 border border-borders px-2 py-1 rounded">
//             <span>Text Color</span>
//             <input type="color"
//               className="w-full cursor-pointer"
//               value={fields.nTxtCol}
//               onChange={(e) => updateFields("nTxtCol", e.target.value)}
//             />
//           </label> */}

//           {/* Border */}
//           {/* <CssBorderInput
//             value={fields.nBorder}
//             onChange={(val) => updateFields("nBorder", val)}
//           /> */}

//           {/* Shadow */}
//           {/* <BoxShadowInput
//             value={fields.nShadow}
//             onChange={(val) => updateFields("nShadow", val)}
//           /> */}
          
//           {/* Border Radius */}
//           {/* <label className="grid grid-cols-[auto_1fr_auto] items-center gap-2 border border-borders px-2 py-1 rounded">
//             <span>Border Radius</span>
//             <input type="number" min={0}
//               className="w-full py-1 px-2 text-center outline-0 focus-visible:ring-2 ring-btn-bg-pr transition rounded"
//               value={fields.nBorderRad}
//               onChange={(e) => updateFields("nBorderRad", e.target.value)}
//             />
//             <span>px</span>
//           </label> */}
//         </div>
        
//         {/* Note Colors */}
//         {/* <h3 className="heading-3">Note Colors <span className="font-normal italic opacity-80 text-lg">(Click boxes to edit color)</span></h3>
//         <NoteColorSelector
//           colors={noteColors}
//           updateColors={updateNoteColors}
//         /> */}

//         {/* Preview */}
//         {/* <div className="grid gap-4">
//           <h3 className="text-xl font-bold max-sm:text-lg max-sm:semibold">Preview:</h3>
//           <CustomThemePreview fields={fields} noteColors={noteColors} bgStyles={bgStyles} />
//         </div> */}

//         {/* Color Vars */}
//         {/* <div className="grid gap-4">
//           <h3 className="text-xl font-bold max-sm:text-lg max-sm:semibold">Color Vars</h3>
//           <p className="italic text-sm">Customize the colors used on buttons and such</p>
//           <ColorVarsInputs colors={colVars} updateColors={updateColVars} />
//         </div> */}

//         {/* Color Vars Preview */}
//         {/* <div className="grid gap-4">
//           <h3 className="heading-4">Preview:</h3>
//           <section className="rounded border border-borders py-4 px-6 grid gap-4" style={{
//             backgroundColor: getVarVal("--background"),
//             color: getVarVal("--text"),
//           }}>
//             <h1 className="text-2xl font-bold">Hello World!</h1>
//             <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere sequi incidunt porro saepe nemo. Nostrum, quam id debitis voluptatibus recusandae error, nihil officia animi accusantium deleniti voluptatem reiciendis officiis et.</p>
//             <section className="flex flex-wrap gap-2 p-2 border rounded"
//               style={{color: getVarVal("--btn-text"), borderColor: getVarVal("--borders")}}
//             >
//               <button className="px-4 py-2 rounded-full cursor-pointer" 
//                 style={{backgroundColor: getVarVal("--btn-bg-dk")}}
//               >Dark Button</button>

//               <button className="px-4 py-2 rounded-full cursor-pointer" 
//                 style={{backgroundColor: getVarVal("--btn-bg-pr")}}
//               >Primary Button</button>

//               <button className="px-4 py-2 rounded-full cursor-pointer" 
//                 style={{backgroundColor: getVarVal("--btn-bg-acc")}}
//               >Accent Button</button>

//               <button className="px-4 py-2 border rounded-full cursor-pointer" 
//                 style={{borderColor: getVarVal("--delete"), color: getVarVal("--delete")}}
//               >Delete Button</button>
//             </section>
//           </section>
//         </div> */}