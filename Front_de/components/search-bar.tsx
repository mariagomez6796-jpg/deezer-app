"use client";
"use client"

import { useState } from "react";

export default function SearchBar({ onSearch, isLoading }: any) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (!query) return;
    onSearch(query);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Buscar artista..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch} disabled={isLoading}>
        {isLoading ? "Buscando..." : "Buscar"}
      </button>
    </div>
  );
}