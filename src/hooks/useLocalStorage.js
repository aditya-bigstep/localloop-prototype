// CUSTOM HOOK: useLocalStorage
// Works just like useState, but it also saves the value in the browser's
// localStorage, so the value is still there after a page refresh.
//
// Usage: const [value, setValue] = useLocalStorage("some-key", startValue);
import { useState, useEffect } from "react";

function useLocalStorage(key, startValue) {
  // Read the saved value once, when the component first appears.
  // If nothing is saved yet, use startValue.
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : startValue;
  });

  // SIDE EFFECT: every time "value" changes, save it to localStorage.
  // localStorage only stores text, so we turn the value into text with JSON.stringify.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
