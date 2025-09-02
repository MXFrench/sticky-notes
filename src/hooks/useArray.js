import { useState } from "react";

const getFuncVal = (defaultValue) => {
    if (typeof defaultValue === "function") return defaultValue();
    return defaultValue;
  }

export default function useArray (defaultValue = []) {
  const [arr, setArr] = useState(() => getFuncVal(defaultValue));

  const updateArr = (index, newValue) => {
    setArr(prev => prev.map( (curVal, i) => index === i ? newValue : curVal ));
  }

  const resetArr = (resetValue = defaultValue) => {
    setArr(getFuncVal(resetValue));
  }

  return [arr, updateArr, resetArr];
}