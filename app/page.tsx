"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { v4 as uuidv4 } from "uuid";
import { FaBookOpen, FaPlus, FaTrash } from "react-icons/fa";

const notebookPages = ["Personal", "Work", "Ideas", "Reminders", "Archive"];

export default function Page() {
  const [activePage, setActivePage] = useState("Personal");
  const [notes, setNotes] = useState<Record<string, { id: string; text: string }[]>>({});
  const [input, setInput] = useState("");

  // Load from local storage
  useEffect(() => {
    const stored = localStorage.getItem("multiPageNotes");
    if (stored) setNotes(JSON.parse(stored));
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem("multiPageNotes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!input.trim()) return;
    setNotes({
      ...notes,
      [activePage]: [{ id: uuidv4(), text: input }, ...(notes[activePage] || [])],
    });
    setInput("");
  };

  const deleteNote = (id: string) => {
    setNotes({
      ...notes,
      [activePage]: notes[activePage].filter((n) => n.id !== id),
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col items-center p-8">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-8"
      >
        <FaBookOpen className="text-blue-600 text-4xl" />
        <h1 className="text-4xl font-bold text-blue-700">My Notebook</h1>
      </motion.div>

      {/* PAGE TABS */}
      <div className="flex gap-3 mb-8 flex-wrap justify-center">
        {notebookPages.map((page) => (
          <button
            key={page}
            onClick={() => setActivePage(page)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              activePage === page
                ? "bg-blue-600 text-white shadow-md"
                : "bg-gray-200 hover:bg-gray-300 text-gray-700"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      {/* INPUT */}
      <div className="flex items-center w-full max-w-xl mb-8 bg-white rounded-full shadow px-4 py-2">
        <input
          type="text"
          placeholder={`Add a note in ${activePage}...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 outline-none px-3 text-gray-700 bg-transparent"
        />
        <button
          onClick={addNote}
          className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition"
        >
          <FaPlus />
        </button>
      </div>

      {/* PAGE CONTENT (Animated) */}
      <div className="relative w-full max-w-2xl min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute w-full"
          >
            {notes[activePage] && notes[activePage].length > 0 ? (
              <div className="grid gap-4">
                {notes[activePage].map((note) => (
                  <motion.div
                    key={note.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
                  >
                    <p className="text-gray-800">{note.text}</p>
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-gray-400 text-center mt-20"
              >
                No notes yet in {activePage}.
              </motion.p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
