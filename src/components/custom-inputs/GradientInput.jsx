import { useEffect, useState } from "react"
import useArray from "../../hooks/useArray";
import ControlledNumberInput from "./ControlledNumberInput";

const gradientTypes = [
  {
    id: 0,
    name: "Linear Gradient",
    value: "linear-gradient",
  },
  {
    id: 1,
    name: "Repeating Linear Gradient",
    value: "repeating-linear-gradient",
  },
  {
    id: 2,
    name: "Radial Gradient",
    value: "radial-gradient",
  },
  {
    id: 3,
    name: "Conic Gradient",
    value: "conic-gradient",
  },
  {
    id: 4,
    name: "Repeating Conic Gradient",
    value: "repeating-conic-gradient",
  }
];

const gradientDefaults = {
  "linear-gradient": [90, "#9FC1DB", 0, "#FFEC95", 100],
  "repeating-linear-gradient": [90, "#9FC1DB", 0, "#FFEC95", 20],
  "radial-gradient": ["#9FC1DB", 0, "#FFEC95", 100],
  "conic-gradient": ["#9FC1DB", 0, "#FFEC95", 100],
  "repeating-conic-gradient": ["#9FC1DB", 0, "#FFEC95", 20],
}

const strToVals = (value) => {
  const arr = value.split("(")[1].split(")").join().split(" ").map(a => a.split(",").join(""));
  const vals = arr.map(v => {
    if (v.includes("deg")) return parseInt(v.split("deg").join(""));
    if (v.includes("%")) return parseInt(v.split("#").join(""));
    return v;
  });
  return vals;
}

const valsToStr = (vals) => {
  const isLinear = vals.length === 5;
  const stringified = vals.map((v, i) => {
    if (v.toString().includes("#")) return v;
    if (isLinear && i === 0) return `${v}deg`;
    return `${v}%`;
  });
  const str = stringified.reduce((curStr, nextBit, index) => {
    const separator = isLinear ? (
      index % 2 === 0 ? " " : ", "
    ) : (
      index % 2 === 0 ? ", " : " "
    );
    return `${curStr}${separator}${nextBit}`;
  });
  return str;
}

const GradientInput = ({ value, onChange }) => {
  const [type, setType] = useState(value.split("(")[0] || "linear-gradient");
  const [gradVals, updateGradVals, resetArr] = useArray(strToVals(value));

  const getLabel = (i) => {
    const format = gradVals.length === 5 ? (
      ["Direction", "Start Color", "Position", "End Color", "Position"]
    ) : (
      ["Start Color", "Position", "End Color", "Position"]
    );
    return format[i];
  }

  useEffect(() => {
    onChange(`${type}(${valsToStr(gradVals)})`);
  }, [gradVals]);
  
  useEffect(() => {
    if (value.includes(type)) return; // Return if current value is the same kind of gradient as the selected type
    resetArr(gradientDefaults[type]);
  }, [type]);

  return (
    <section className="grid gap-2">
      {/* Gradient Type Select */}
      <label className="grid grid-cols-[auto_1fr] gap-2 items-center">
        <span className="font-semibold">Gradient Type:</span>
        <select value={type} onChange={(e) => setType(e.target.value)} className="select">
          {gradientTypes.map(type => (
            <option key={type.id} value={type.value}>{type.name}</option>
          ))}
        </select>
      </label>
      
      {/* Other inputs */}
      <div className="flex gap-2 items-center flex-wrap">
        {gradVals?.map((v, i) => (
          <label key={i} className="inline-label w-40">
            <span>{getLabel(i)}</span>
            {v.toString().includes("#") ? (
              <input className="input"
                type="color"
                value={v}
                onChange={(e) => updateGradVals(i, e.target.value)}
              />
            ) : (
              <ControlledNumberInput
                min={0} max={(i === 0 && gradVals.length === 5) ? 360 : 100}
                value={v}
                onChange={(val) => updateGradVals(i, val)}
              />
            )}
          </label>
        ))}
      </div>
    </section>
  )
}

export default GradientInput
