import React, { useState } from "react";
import { MdClose } from "react-icons/md";

const TagInput = ({ tags, setTags }) => {
  const [inputValue, setInputValue] = useState("");

  const addTag = () => {
    const newTag = inputValue.trim();

    if (newTag !== "" && !tags.includes(newTag)) {
      setTags(prev => [...prev, newTag]);
      setInputValue("");
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }

    if (e.key === "Backspace" && inputValue === "") {
      setTags(prev => prev.slice(0, -1));
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3">
        {tags.map((tag) => (
          <div
            key={tag}
            className="flex items-center gap-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm"
          >
            #{tag}
            <MdClose
              className="cursor-pointer"
              onClick={() => removeTag(tag)}
            />
          </div>
        ))}
      </div>

      <input
        type="text"
        className="w-full border border-slate-300 rounded p-2 text-black outline-none"
        placeholder="Add tag and press Enter"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};

export default TagInput;