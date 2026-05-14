import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";

const Navbar = ({ userInfo, search, setSearch }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();
  const navigate = useNavigate();

  const onLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const fullName = userInfo?.fullName || "User";

  const getInitials = (name = "") =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      console.log("Search:", search);
    }
  };

  const clearSearch = () => {
    setSearch("");
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-purple-600">NotesApp</h1>

      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={handleSearch}
        onClear={clearSearch}
      />

      <div ref={menuRef} className="relative">
        <div
          onClick={() => setOpen(!open)}
          className="w-10 h-10 bg-purple-600 text-white flex items-center justify-center rounded-full cursor-pointer font-bold"
        >
          {getInitials(fullName)}
        </div>

        {open && (
          <div className="absolute right-0 mt-3 w-48 bg-white shadow-lg rounded-lg p-3 z-50">
            <p className="text-sm font-semibold">{fullName}</p>

            <button
              onClick={onLogout}
              className="w-full bg-red-500 text-white py-2 mt-3 rounded"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;