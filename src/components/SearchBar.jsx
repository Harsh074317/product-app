import { useState, useEffect } from "react";

function SearchBar({ onSearch }) {
  const [text, setText] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(text);
    }, 500);
    return () => clearTimeout(timer);
  }, [text, onSearch]);

  return (
    <input
      className="input"
      placeholder="Search product by name..."
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );
}
export default SearchBar;
