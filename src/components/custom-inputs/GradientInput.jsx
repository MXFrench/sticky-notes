import React from 'react'

const GradientInput = ({ value, onChange }) => {
  return (
    <div>GradientInput</div>
  )
}

export default GradientInput

// import { useEffect, useState } from "react";

// const gradientTypes = [
//   {
//     id: 0,
//     name: "Linear Gradient",
//     value: "linear-gradient",
//   },
//   {
//     id: 1,
//     name: "Radial Gradient",
//     value: "radial-gradient",
//   },
//   {
//     id: 2,
//     name: "Conic Gradient",
//     value: "conic-gradient",
//   }
// ];

// const parseLinear = (obj) => {
//   const {direction, startPos, startCol, endPos, endCol} = obj;
//   return `linear-gradient(${direction}deg, ${startCol} ${startPos}%, ${endCol} ${endPos}%)`;
// }

// const unParseLinear = (str) => {
//   const cleanStr = str.split("linear-gradient(").join("").split(")").join("");
//   const strData = cleanStr.split(" ").map(d => d.split(",").join(""));
//   const data = {
//     direction: parseInt(strData[0].split("deg").join("")),
//     startCol: strData[1],
//     startPos: parseInt(strData[2].split("%").join("")),
//     endCol: strData[3],
//     endPos: parseInt(strData[4].split("%").join("")),
//   }
//   return data;
// }

// const GradientInput = ({ initialVal, setVal }) => {
//   const [type, setType] = useState(gradientTypes[0].value);
//   const [linear, setLinear] = useState(unParseLinear(initialVal));

//   const updateLinear = (field, val) => {
//     setVal(parseLinear(linear));
//     setLinear(prev => ({
//       ...prev,
//       [field]: val,
//     }));
//   }

//   const handleDirectionChange = (e) => {
//     const curVal = e.target.value;
//     const fixVal = (val, min, max) => {
//       if (val > max) {
//         return max;
//       } else if (val < min) {
//         return min;
//       } else {
//         return val;
//       }
//     }
//     updateLinear("direction", fixVal(curVal, 0, 360));
//   }

//   return (
//     <section className="grid gap-2">
//       <label className="grid grid-cols-[auto_1fr] gap-2 items-center">
//         <span className="font-semibold">Gradient Type:</span>
//         <select className="w-full py-2 px-3 rounded border border-borders focus-visible:ring-2 focus-visible:ring-btn-bg-pr transition outline-0 cursor-pointer"
//           value={type} onChange={(e) => setType(e.target.value)}
//         >
//           {gradientTypes.map(type => (
//             <option key={type.id} value={type.value}>{type.name}</option>
//           ))}
//         </select>
//       </label>
      
//       <div className="grid min-[32rem]:grid-cols-2 md:grid-cols-[1fr_repeat(2,_1fr_2fr)] gap-4">
//         <label className="max-md:col-span-full grid grid-cols-[auto_1fr] gap-2 items-center rounded-sm border border-borders px-1 text-xs font-semibold">
//           <span>Direction</span>
//           <input type="number" 
//             min={0} max={360} maxLength={3}
//             placeholder="degrees" 
//             className="px-2 py-1 outline-0 focus-visible:ring-2 ring-btn-bg-pr/50 rounded-xs"
//             value={linear.direction}
//             onChange={handleDirectionChange}
//           />
//         </label>

//         <label className="grid grid-cols-[auto_1fr] gap-2 items-center rounded-sm border border-borders px-1 text-xs font-semibold">
//           <span>Start</span>
//           <input type="number" 
//             min={0} max={100} 
//             placeholder="%" 
//             className="px-2 py-1 outline-0 focus-visible:ring-2 ring-btn-bg-pr/50 rounded-xs" 
//             value={linear.startPos}
//             onChange={(e) => updateLinear("startPos", e.target.value)}
//           />
//         </label>

//         <label className="grid grid-cols-[auto_1fr] gap-2 items-center rounded-sm border border-borders px-1 text-xs font-semibold">
//           <span>Color</span>
//           <input type="color" 
//             className="w-full cursor-pointer"
//             value={linear.startCol}
//             onChange={(e) => updateLinear("startCol", e.target.value)}
//           />
//         </label>

//         <label className="grid grid-cols-[auto_1fr] gap-2 items-center rounded-sm border border-borders px-1 text-xs font-semibold">
//           <span>End</span>
//           <input type="number" 
//             min={0} max={100} 
//             placeholder="%" 
//             className="px-2 py-1 outline-0 focus-visible:ring-2 ring-btn-bg-pr/50 rounded-xs"
//             value={linear.endPos}
//             onChange={(e) => updateLinear("endPos", e.target.value)}
//           />
//         </label>
        
//         <label className="grid grid-cols-[auto_1fr] gap-2 items-center rounded-sm border border-borders px-1 text-xs font-semibold">
//           <span>Color</span>
//           <input type="color"
//             className="w-full cursor-pointer"
//             value={linear.endCol}
//             onChange={(e) => updateLinear("endCol", e.target.value)}
//           />
//         </label>
//       </div>
//     </section>
//   )
// }

// export default GradientInput