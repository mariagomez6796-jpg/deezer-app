"use client";
"use client"

import { useState } from "react";

export default function SearchBar({ onSearch, isLoading }: any) {
  // Estado para guardar lo que el usuario escribe
  const [query, setQuery] = useState("");
// Función que se ejecuta al presionar el botón Buscar
  const handleSearch = () => {
    if (!query) return;
    onSearch(query);
  };

  return (
    <div>
      {/* Input para que el usuario escriba el nombre del artista */}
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