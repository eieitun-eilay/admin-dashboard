"use client";

import { useState } from "react";
import { MoreVertical, Edit3, Trash2 } from "lucide-react";

type Props = {
  id: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export default function ButtonActions({ id, onEdit, onDelete }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex justify-end">
      <button
        onClick={() => setOpen(!open)}
        className="p-1.5 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition"
      >
        <MoreVertical className="w-5 h-5" />
      </button>

      {open && (
        <div className="absolute right-0 top-8 z-10 w-32 rounded-lg border bg-white p-1 shadow-lg text-sm">
          <button
            onClick={() => {
              onEdit?.(id);
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded px-3 py-1.5 text-left text-gray-700 hover:bg-gray-50"
          >
            <Edit3 className="w-4 h-4 text-gray-500" />
            Edit
          </button>
          <button
            onClick={() => {
              onDelete?.(id);
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded px-3 py-1.5 text-left text-red-600 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4 text-red-500" />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}