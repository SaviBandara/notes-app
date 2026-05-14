import React, { useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";

const Input = ({ id, label, type, placeholder, value, onChange }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mb-4">
      <label htmlFor={id} className="block mb-2 text-sm font-medium">
        {label}
        </label>

      <div className="relative">
        <input
         id={id}
          type={
            type === "password"
              ? showPassword
                ? "text"
                : "password"
              : type
          }
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full border rounded-lg px-4 py-3 pr-12 outline-none focus:border-purple-500"
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(prev => !prev)}
            className="absolute right-3 top-3 cursor-pointer"
            aria-label="Toggle password visibility"
          >
            {showPassword ? <LuEyeOff /> : <LuEye />}
          </button>
        )}
      </div>
    </div>
  );
};

export default React.memo(Input);