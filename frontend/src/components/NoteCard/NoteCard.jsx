import React from "react";
import {
  MdOutlinePushPin,
  MdCreate,
  MdDelete,
} from "react-icons/md";

const NoteCard = ({
  noteId,
  title,
  date,
  content,
  tags,
  isPinned,
  onEdit,
  onDelete,
  onPinNote,
}) => {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">

      {/* HEADER */}
      <div className="flex justify-between">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-xs text-gray-500">{date}</p>
        </div>

        <MdOutlinePushPin
          className={`text-xl cursor-pointer ${
            isPinned ? "text-purple-600" : "text-gray-300"
          }`}
          onClick={() => onPinNote({ _id: noteId, isPinned })}
        />
      </div>

      {/* CONTENT */}
      <p className="text-sm mt-2 text-gray-600">
        {content?.slice(0, 80)}
      </p>

      {/* TAGS */}
      <div className="flex gap-2 flex-wrap mt-3">
        {tags?.map((tag, i) => (
          <span
            key={i}
            className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* ACTIONS */}
      <div className="flex justify-end gap-3 mt-4">
        <MdCreate
          className="cursor-pointer text-gray-500 hover:text-purple-600"
          onClick={() => onEdit({ _id: noteId, title, content, tags })}
        />

        <MdDelete
          className="cursor-pointer text-gray-500 hover:text-red-500"
          onClick={() => onDelete(noteId)}
        />
      </div>
    </div>
  );
};

export default NoteCard;