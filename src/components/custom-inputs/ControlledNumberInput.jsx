
const ControlledNumberInput = ({ min, max, value, onChange }) => {
  const handleChange = (e) => {
    const curVal = e.target.value;
    if (parseInt(curVal) < min) {
      onChange(min);
    } else if (parseInt(curVal) > max) {
      onChange(max)
    } else {
      onChange(curVal);
    }
  }

  return (
    <input type="number"
    className="input"
      min={min} max={max}
      value={value}
      onChange={handleChange}
    />
  )
}

export default ControlledNumberInput