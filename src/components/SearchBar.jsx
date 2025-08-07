import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (city) onSearch(city);
  };
  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        placeholder="Cari kota..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="submit">Cari</button>
    </form>
  );
}