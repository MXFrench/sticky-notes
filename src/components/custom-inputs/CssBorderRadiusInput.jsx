import { useEffect, useState } from "react";

const strToNum = (str) => {
  return str.split("px").join("");
}

const numToStr = (num) => {
  return `${num}px`;
}

const CssBorderRadiusInput = ({ value, onChange }) => {
  const [num, setNum] = useState(strToNum(value));

  const handleChange = (e) => {
    const newVal = e.target.value;
    setNum(e < 0 ? 0 : newVal);
  }

  useEffect(() => onChange(numToStr(num)), [num]);

  return (
    <input type="number"
      min={0}
      className="w-full py-1 px-2 text-center outline-0 focus-visible:ring-2 ring-btn-bg-pr transition rounded"
      value={num}
      onChange={handleChange}
    />
  )
}

export default CssBorderRadiusInput