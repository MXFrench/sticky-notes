import { useEffect, useState } from "react";
import { useCustomTheme } from "../hooks/useCustomContext"
import { getBlackWhite } from "../lib/functions";
import GradientInput from "./custom-inputs/GradientInput";

const setTabs = [
  {
    name: "color",
    label: "Solid Color",
  },
  {
    name: "gradient",
    label: "Gradient",
  },
  {
    name: "pattern",
    label: "Pattern",
  },
  {
    name: "image",
    label: "Image",
  },
  
];

const getDefault = (currentValue, type, defaultValue) => {
  if (!currentValue || !currentValue?.includes(type)) return defaultValue;
  return currentValue;
}

const ThemeBgSelect = () => {
  const { draft: { backgroundStyles }, setBgStyles } = useCustomTheme();
  
  const [tab, setTab] = useState(setTabs[0].name);
  const [color, setColor] = useState({
    backgroundColor: backgroundStyles.backgroundColor || "#EEEEEE",
  });
  const [gradient, setGradient] = useState({
    backgroundImage: getDefault(backgroundStyles.backgroundImage, "-gradient(", "linear-gradient(45deg, #ec7374 0%, #ffffff 100%)"),
  });
  const [pattern, setPattern] = useState({});
  const [image, setImage] = useState({
    backgroundImage: getDefault(backgroundStyles.backgroundImage, "url(", "url('https://placehold.co/500x200')"),
  });

  useEffect(() => {
    switch(tab) {
      case setTabs[0].name:
        setBgStyles(color);
        break;
      case setTabs[1].name:
        setBgStyles(gradient);
        break;
      case setTabs[2].name:
        setBgStyles(pattern);
        break;
      case setTabs[3].name:
        setBgStyles(image);
        break;
      default:
        break;
    }
  }, [tab, color, gradient, pattern, image]);

  return (
    <div className="form-section">
      {/* Tabs */}
      <section className="grid grid-cols-4 max-md:grid-cols-2 gap-4">
        {setTabs.map(t => (
          <button key={t.name} className={`w-full border border-btn-bg-acc rounded py-1 px-2 cursor-pointer hover:bg-btn-bg-acc hover:text-btn-text transition ${tab === t.name && "bg-btn-bg-dk text-btn-text"}`}
            onClick={() => setTab(t.name)}
          >{t.label}</button>
        ))}
      </section>

      {/* Preview */}
      <section style={backgroundStyles} className="border border-borders h-48 rounded-sm grid place-content-center">
        <p className="text-lg font-bold" style={{color: getBlackWhite(backgroundStyles?.backgroundColor)}}>Preview</p>
      </section>

      <section className="border border-borders rounded p-4">

        {/* Solid Color Background */}
        {tab === setTabs[0].name && (
          <label className="grid grid-cols-[auto_1fr] items-center gap-2 cursor-pointer max-sm:grid-cols-1">
             <span className="text-lg font-semibold">Choose Color: </span>
             <input type="color"
               className="cursor-pointer p-1 rounded border border-borders w-full h-12"
               value={color.backgroundColor}
               onChange={(e) => setColor({backgroundColor: e.target.value})}
             />
          </label>
        )}

        {/* Gradient Background */}
        {tab === setTabs[1].name && (
          <GradientInput 
            value={gradient.backgroundImage} 
            onChange={(val) => setGradient({backgroundImage: val})} 
          />
        )}

      </section>

    </div>
  )
}

export default ThemeBgSelect












// import { useEffect, useState } from "react";
// import GradientInput from "./GradientInput";
// import { getBlackWhite } from "../../lib/functions";
// import PatternPicker from "./PatternPicker";

// const setTabs = [
//   {
//     name: "color",
//     label: "Solid Color",
//   },
//   {
//     name: "gradient",
//     label: "Gradient",
//   },
//   {
//     name: "pattern",
//     label: "Pattern",
//   },
//   {
//     name: "image",
//     label: "Image",
//   },
  
// ];

// const ThemeBgSelect = ({ bgStyles, setBgStyles }) => {
//   const [tab, setTab] = useState(setTabs[0].name);
//   const [bgColor, setBgColor] = useState(bgStyles?.backgroundColor || "#ffffff");
//   const [gradient, setGradient] = useState(bgStyles?.backgroundImage || "linear-gradient(45deg, #ec7374 0%, #ffffff 100%)");
//   const [pattern, setPattern] = useState({});
//   const [image, setImage] = useState("");

//   useEffect(() => {
//     if (tab === "color") {
//       setBgStyles({ backgroundColor: bgColor });
//     } else if (tab === "gradient") {
//       setBgStyles({ backgroundImage: gradient });
//     } else if (tab === "pattern") {
//       setBgStyles(pattern);
//     } else if (tab === "image") {
//       setBgStyles({
//         backgroundImage: `url("${image}")`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       });
//     }
//   }, [tab, bgColor, gradient, pattern, image]);

//   return (
//     <div className="grid gap-4">
//       {/* Tabs */}
//       <section className="grid grid-cols-4 max-md:grid-cols-2 gap-4">
//         {setTabs.map(t => (
//           <button key={t.name} className={`w-full border border-btn-bg-acc rounded py-1 px-2 cursor-pointer hover:bg-btn-bg-acc hover:text-btn-text transition ${tab === t.name && "bg-btn-bg-dk text-btn-text"}`}
//             onClick={() => setTab(t.name)}
//           >{t.label}</button>
//         ))}
//       </section>
      
//       {/* Preview */}
//       <section className="border border-borders h-48 rounded-sm grid place-content-center"
//         style={bgStyles}
//       ><p className="text-lg font-bold" style={{color: getBlackWhite(bgColor)}}>Preview</p></section>

//       <section className="border border-borders rounded p-4">

//         {/* Single Color Picker */}
//         {tab === setTabs[0].name && (
//           <label className="grid grid-cols-[auto_1fr] items-center gap-2 cursor-pointer max-sm:grid-cols-1">
//             <span className="text-lg font-semibold">Choose Color: </span>
//             <input type="color"
//               className="cursor-pointer p-1 rounded border border-borders w-full h-12"
//               value={bgColor}
//               onChange={(e) => setBgColor(e.target.value)}
//             />
//           </label>
//         )}

//         {/* Gradient Picker */}
//         {tab === setTabs[1].name && (
//           <GradientInput initialVal={gradient} setVal={(str) => setGradient(str)} />
//         )}

//         {/* Pattern Picker */}
//         {tab === setTabs[2].name && (
//           <PatternPicker value={pattern} onChange={(val) => setPattern(val)} />
//         )}

//         {/* Image Picker */}
//         {tab === setTabs[3].name && (
//           <label className="grid grid-cols-[auto_1fr] items-center gap-2 cursor-pointer max-sm:grid-cols-1">
//             <span className="text-lg font-semibold">Paste Image URL: </span>
//             <input type="text"
//               className="cursor-pointer p-2 rounded border border-borders w-full outline-0 focus-visible:ring-2 ring-btn-bg-pr/50 transition bg-borders/10 hover:bg-btn-bg-pr/5"
//               value={image}
//               onChange={(e) => setImage(e.target.value)}
//             />
//           </label>
//         )}
//       </section>
//     </div>
//   )
// }

// export default ThemeBgSelect