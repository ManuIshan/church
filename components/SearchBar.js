'use client';

import { FaSearch } from 'react-icons/fa';

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="search-wrapper">

      <FaSearch className="search-icon" />

      <input
        type="text"
        value={value}
        placeholder={placeholder || "Search..."}
        onChange={(e) => onChange(e.target.value)}
      />

    </div>
  );
}