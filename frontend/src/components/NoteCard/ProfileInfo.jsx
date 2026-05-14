import React from "react";
import { getInitials } from "../../utils/helper";

const ProfileInfo = ({ userInfo, onLogout }) => {
  return (
    <div className="flex items-center gap-3">

      {/* Avatar */}
      <div className="w-12 h-12 flex items-center justify-center rounded-full text-slate-950 font-medium bg-white">
        {getInitials(userInfo?.fullName || "")}
      </div>

      {/* Name + Logout */}
      <div>
        <p className="text-sm font-medium">
          {userInfo?.fullName}
        </p>

        <button
          className="text-sm text-slate-700 underline hover:text-purple-600 cursor-pointer"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>

    </div>
  );
};

export default ProfileInfo;