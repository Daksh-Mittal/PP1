import { useState } from "react";
import { getSuggestions } from "../../services/searchApi";
import useDebounce from "../../hooks/useDebounce";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const debouncedFetch = useDebounce(async (value) => {
    if (!value) return;
    const data = await getSuggestions(value);
    setSuggestions(data);
  }, 300);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debouncedFetch(value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={handleChange}
      />

      <ul>
        {suggestions.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}