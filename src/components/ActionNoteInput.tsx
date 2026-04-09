"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { Plus } from "lucide-react";

export function ActionNoteInput() {
  const [text, setText] = useState("");
  const addNote = useStore((state) => state.addNote);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addNote(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a quick note or action..."
        className="input flex-1 text-sm"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className="btn-primary w-10 h-10 rounded-xl flex items-center justify-center shrink-0 disabled:opacity-40"
      >
        <Plus className="w-4 h-4" />
      </button>
    </form>
  );
}
