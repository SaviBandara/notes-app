import React, { useState, useEffect } from "react";
import Navbar from "../../components/layouts/Navbar";
import NoteCard from "../../components/NoteCard/NoteCard";
import { MdAdd } from "react-icons/md";
import AddEditNotes from "./AddEditNotes";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "react-toastify";

import emptyNote from "../../assets/empty-note.png";

Modal.setAppElement("#root");

const Home = () => {
  const [openAddEditModal, setOpenAddEditModal] = useState({
    isShown: false,
    type: "add",
    data: null,
  });

  const [userInfo, setUserInfo] = useState(null);
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const getUserInfo = async () => {
    try {
      const response = await axiosInstance.get("/get-user");
      if (response.data?.user) setUserInfo(response.data.user);
    } catch (error) {
      console.log(error);
      if (error.response?.status === 401) {
        localStorage.clear();
        navigate("/login");
      }
    }
  };

  const getNotes = async () => {
    try {
      const response = await axiosInstance.get("/get-all-notes");
      if (response.data?.notes) setNotes(response.data.notes);
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to fetch notes");
    }
  };

  const deleteNote = async (note) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    try {
      const response = await axiosInstance.delete(`/delete-note/${note._id}`);
      if (response.data?.note) {
        toast.success("Note deleted");
        getNotes();
      }
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  const updateIsPinned = async (note) => {
    try {
      const response = await axiosInstance.put(
        `/update-note-pinned/${note._id}`,
        { isPinned: !note.isPinned }
      );

      if (response.data?.note) {
        toast.success("Updated");
        getNotes();
      }
    } catch (error) {
      toast.error("Failed");
    }
  };

  useEffect(() => {
    getUserInfo();
    getNotes();
  }, []);

  const closeModal = () => {
    setOpenAddEditModal({
      isShown: false,
      type: "add",
      data: null,
    });
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar
        userInfo={userInfo}
        search={search}
        setSearch={setSearch}
      />

      <div className="container mx-auto px-4">
        {filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note._id}
                title={note.title}
                date={note.createdOn}
                content={note.content}
                tags={note.tags}
                isPinned={note.isPinned}
                onEdit={() => {}}
                onDelete={() => deleteNote(note)}
                onPinNote={() => updateIsPinned(note)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-96 text-center">
            <img
              src={emptyNote}
              className="w-72 opacity-80 mb-4"
              alt="empty"
            />
            <h2 className="text-xl font-semibold text-slate-600">
              No Notes Found
            </h2>
            <p className="text-slate-400 mt-2">
              {search.trim() === ""
                ? "Start by adding your first note"
                : "No matching notes found"}
            </p>
          </div>
        )}
      </div>

      <button
        className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-600 hover:bg-purple-700 fixed right-6 bottom-6 shadow-lg"
        onClick={() =>
          setOpenAddEditModal({
            isShown: true,
            type: "add",
            data: null,
          })
        }
      >
        <MdAdd className="text-[32px] text-white" />
      </button>

      <Modal
        isOpen={openAddEditModal.isShown}
        onRequestClose={closeModal}
        style={{
          overlay: { backgroundColor: "rgba(0,0,0,0.5)", zIndex: 999 },
        }}
        className="bg-white w-[90%] max-w-[600px] rounded-xl mx-auto mt-14 p-5 outline-none"
      >
        <AddEditNotes onClose={closeModal} getAllNotes={getNotes} />
      </Modal>
    </>
  );
};

export default Home;