import React, { useState } from "react";
import { MdClose } from "react-icons/md";
import TagInput from "../../components/Inputs/TagInput";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "react-toastify";

const AddEditNotes = ({ onClose, getAllNotes }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState([]);

  const [loading, setLoading] = useState(false);

  // ADD NOTE
  const handleSave = async () => {
    // Validation
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    if (!content.trim()) {
      toast.error("Content is required");
      return;
    }

    setLoading(true);

    try {
      const response = await axiosInstance.post("/add-note", {
        title: title.trim(),
        content: content.trim(),
        tags,
      });

      if (response.data?.note) {
        toast.success("Note added successfully!");

        // Refresh notes
        if (getAllNotes) {
          getAllNotes();
        }

        // Clear form
        setTitle("");
        setContent("");
        setTags([]);

        // Close modal
        onClose();
      }

    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to add note"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">

      {/* CLOSE BUTTON */}
      <button
        className="absolute -top-1 -right-1"
        onClick={onClose}
      >
        <MdClose className="text-xl text-slate-400 hover:text-red-500 cursor-pointer" />
      </button>

      {/* TITLE */}
      <div className="flex flex-col gap-2">
        <label className="input-label">
          TITLE
        </label>

        <input
          type="text"
          className="text-2xl text-slate-950 outline-none"
          placeholder="Go To Gym at 5"
          value={title}
          onChange={({ target }) =>
            setTitle(target.value)
          }
        />
      </div>

      {/* CONTENT */}
      <div className="flex flex-col gap-2 mt-4">
        <label className="input-label">
          CONTENT
        </label>

        <textarea
          type="text"
          className="text-sm text-slate-950 outline-none bg-slate-50 p-3 rounded resize-none"
          placeholder="Content"
          rows={10}
          value={content}
          onChange={({ target }) =>
            setContent(target.value)
          }
        />
      </div>

      {/* TAG INPUT */}
      <div className="mt-3">
        <label className="input-label">
          TAGS
        </label>

        <TagInput
          tags={tags}
          setTags={setTags}
        />
      </div>

      {/* BUTTON */}
      <button
        className="btn-primary font-medium mt-5 p-3"
        onClick={handleSave}
        disabled={loading}
      >
        {loading ? "ADDING..." : "ADD"}
      </button>
    </div>
  );
};

export default AddEditNotes;