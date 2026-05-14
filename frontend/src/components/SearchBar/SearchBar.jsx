import React from "react";
import { FiSearch } from "react-icons/fi";

const SearchBar = ({ value, onChange, onKeyDown }) => {
  return (
    <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg w-80">
      <FiSearch className="text-gray-500 mr-2" />

      <input
        type="text"
        placeholder="Search notes..."
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        className="bg-transparent outline-none w-full"
      />
    </div>
  );
};

export default SearchBar;