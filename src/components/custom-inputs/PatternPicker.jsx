import { useEffect, useState } from "react";

const patternBgis = [
  "radial-gradient($color $thicknesspx, transparent 0)",
  "linear-gradient($color $thicknesspx, transparent 0)",
  "linear-gradient(to right, $color $thicknesspx, transparent 0)",
  "linear-gradient(to right, $color $thicknesspx, transparent 0), linear-gradient($color $thicknesspx, transparent 0)",
  "linear-gradient(45deg, transparent 50%, $color 50%, $color calc(50% + $thicknesspx), transparent calc(50% + $thicknesspx)), linear-gradient(135deg, transparent 50%, $color 50%, $color calc(50% + $thicknesspx), transparent calc(50% + $thicknesspx))",
  "linear-gradient(45deg, transparent 50%, $color 50%, $color calc(50% + $thicknesspx), transparent calc(50% + $thicknesspx))",
  "linear-gradient(135deg, transparent 50%, $color 50%, $color calc(50% + $thicknesspx), transparent calc(50% + $thicknesspx))",
  "linear-gradient(15deg, transparent 50%, $color 50%, $color calc(50% + $thicknesspx), transparent calc(50% + $thicknesspx)), linear-gradient(75deg, transparent 50%, $color 50%, $color calc(50% + $thicknesspx), transparent calc(50% + $thicknesspx))",
  "linear-gradient(35deg, transparent 50%, $color 50%, $color calc(50% + $thicknesspx), transparent calc(50% + $thicknesspx))",
];

const PatternPicker = ({ value, onChange }) => {
  const [patternVars, setPatternVars] = useState({
    color: "#E5E5E5",
    thickness: 2,
    baseColor: "#ffffff",
    size: 24,
    patternId: 0,
  });

  const updatePatternVars = (field, val) => {
    setPatternVars(prev => ({
      ...prev,
      [field]: val,
    }));
  }
  
  const getPattern = (i) => {
    const chosenPattern = patternBgis[i];
    const replaceThickness = chosenPattern.replaceAll("$thickness", patternVars.thickness);
    const replaceColor = replaceThickness.replaceAll("$color", patternVars.color);
    return replaceColor;
  }

  useEffect(() => {
    const styles = {
      backgroundImage: getPattern(patternVars.patternId),
      backgroundColor: patternVars.baseColor,
      backgroundSize: `${patternVars.size}px ${patternVars.size}px`,
    }
    onChange(styles);
  }, [patternVars]);

  return (
    <section className="grid gap-4">
      {/* Inputs */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <label className="grid grid-cols-[auto_1fr] gap-1 items-center bg-borders/25 px-2 py-1 rounded border border-borders">
          <span className="font-semibold text-sm">Color:</span>
          <input type="color"
            className="cursor-pointer w-full p-1 h-8 rounded-sm focus:ring-2 ring-btn-bg-pr/50"
            value={patternVars.color}
            onChange={(e) => updatePatternVars("color", e.target.value)}
          />
        </label>
        
        <label className="grid grid-cols-[auto_1fr] gap-1 items-center bg-borders/25 px-2 py-1 rounded border border-borders">
          <span className="font-semibold text-sm">Thickness:</span>
          <input type="number"
            className="cursor-pointer w-full rounded-sm outline-0 px-2 focus-visible:ring-2 ring-btn-bg-pr/50"
            min={0} placeholder="px"
            value={patternVars.thickness}
            onChange={(e) => updatePatternVars("thickness", e.target.value)}
          />
        </label>

        <label className="grid grid-cols-[auto_1fr] gap-1 items-center bg-borders/25 px-2 py-1 rounded border border-borders">
          <span className="font-semibold text-sm">Size:</span>
          <input type="number"
            className="cursor-pointer w-full rounded-sm outline-0 px-2 focus-visible:ring-2 ring-btn-bg-pr/50"
            placeholder="px"
            value={patternVars.size}
            onChange={(e) => updatePatternVars("size", e.target.value)}
          />
        </label>

        <label className="grid grid-cols-[auto_1fr] gap-1 items-center bg-borders/25 px-2 py-1 rounded border border-borders">
          <span className="font-semibold text-sm">Base Color:</span>
          <input type="color"
            className="cursor-pointer w-full p-1 h-8 rounded-sm focus:ring-2 ring-btn-bg-pr/50"
            value={patternVars.baseColor}
            onChange={(e) => updatePatternVars("baseColor", e.target.value)}
          />
        </label>
      </div>

      {/* Pattern blocks */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[16rem] py-2 px-1 border-y-2 border-borders overflow-y-auto">
        {patternBgis.map((ptrn, i) => (
          <button className={`border border-borders aspect-3/2 rounded cursor-pointer transition ${patternVars.patternId === i && "ring-2 ring-btn-bg-pr"}`}
            key={ptrn}
            style={{
              backgroundImage: getPattern(i),
              backgroundColor: patternVars.baseColor,
              backgroundSize: `${patternVars.size}px ${patternVars.size}px`,
            }}
            onClick={() => updatePatternVars("patternId", i)}
          ></button>
        ))}
      </div>
    </section>
  )
}

export default PatternPicker

// body {
//   --color: #E5E5E5;
//   --thickness: .125rem;
//   --baseColor: #ffffff;
//   --size: 2rem;
// /*   background-image: radial-gradient(var(--color) var(--thickness), transparent 0); */
// /*   background-image: linear-gradient(var(--color) var(--thickness), transparent 0); */
// /*   background-image: linear-gradient(to right, var(--color) var(--thickness), transparent 0); */
// /*   background-image: linear-gradient(to right, var(--color) var(--thickness), transparent 0), linear-gradient(var(--color) var(--thickness), transparent 0);; */
// /*   background-image: linear-gradient(45deg, transparent 50%, var(--color) 50%, transparent calc(50% + var(--thickness))), linear-gradient(135deg, transparent 50%, var(--color) 50%, transparent calc(50% + var(--thickness))); */
// /*   background-image: linear-gradient(45deg, transparent 50%, var(--color) 50%, transparent calc(50% + var(--thickness))); */
// /*   background-image: linear-gradient(135deg, transparent 50%, var(--color) 50%, transparent calc(50% + var(--thickness))); */
// /*   background-image: linear-gradient(15deg, transparent 50%, var(--color) 50%, transparent calc(50% + var(--thickness))), linear-gradient(75deg, transparent 50%, var(--color) 50%, transparent calc(50% + var(--thickness))); */
//   background-image: linear-gradient(35deg, transparent 50%, var(--color) 50%, transparent calc(50% + var(--thickness)));
  
//   background-color: var(--baseColor);
//   background-size: var(--size) var(--size);
  
  
//   height: 100vh;
// }