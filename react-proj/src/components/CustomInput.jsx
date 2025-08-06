import { useState, useEffect } from "react";


export default function CustomInput({ id, value, onChange, defaultValue = "" }) {
  const [internalValue, setInternalValue] = useState(defaultValue);

  useEffect(() => {
    // If value is controlled, always use it
    if (value !== undefined) setInternalValue(value);
  }, [value]);

  return (
    <input
      id={id}
      type="text"
      value={value !== undefined ? value : internalValue}
      onChange={(e) => {
        setInternalValue(e.target.value);
        onChange && onChange(e, id);
      }}
    />
  );
}
