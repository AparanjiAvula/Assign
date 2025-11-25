import React, { useState, useEffect } from "react";

export default function SearchBar({ search, setSearch }) {
  const [input, setInput] = useState(search);

  // Debounce
  function useDebounce(value, delay = 500) {
    const [v, setV] = useState(value);

    useEffect(() => {
      const t = setTimeout(() => setV(value), delay);
      return () => clearTimeout(t);
    }, [value, delay]);

    return v;
  }

  const debouncedValue = useDebounce(input, 500);

  useEffect(() => {
    setSearch(debouncedValue);
  }, [debouncedValue]);

  return (
    <div className="mb-4">
      <input
        className="w-full p-3 border rounded-md shadow-sm"
        placeholder="Search product..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </div>
  );
}
