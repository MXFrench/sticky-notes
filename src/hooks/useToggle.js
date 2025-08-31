import { useState } from "react";

export default function ({ defaultVal = false }) {
  const [isOpen, setIsOpen] = useState(defaultVal);

  const toggle = (setTo = null) => {
    if (setTo === null) {
      setIsOpen(prev => !prev);
    } else {
      setIsOpen(setTo);
    }
  }

  return [isOpen, toggle];
}