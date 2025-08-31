export function capitalize (str) {
  const words = str.split(" ");
  const capitalizedWords = words.map((word) => {
    const firstLetter = word.slice(0, 1);
    const otherLetters = word.slice(1);
    return firstLetter.toUpperCase() + otherLetters.toLowerCase();
  });
  return capitalizedWords.join(" ");
}

export function getAverage(arr) {
  const total = arr.reduce((a, c) => a + c);
  return total / arr.length;
}

export function isDark(hex) {
  const nums = hex.split("#").join("");
  const rgbStrs = [nums.slice(0, 2), nums.slice(2, 4), nums.slice(4, 6)];
  const rgbNums = rgbStrs.map(str => parseInt(str, 16));
  return !(getAverage(rgbNums) > 175);
}

export function getBlackWhite(hex) {
  if (!hex) return null;
  return isDark(hex) ? "#FFFFFF" : "#000000";
}