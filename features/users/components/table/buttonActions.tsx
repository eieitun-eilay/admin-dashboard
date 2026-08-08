"use client";

type Props = {
  id: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export default function ButtonActions({
  id,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => onEdit?.(id)}
        className="text-blue-600"
      >
        Edit
      </button>

      <button
        onClick={() => onDelete?.(id)}
        className="text-red-600"
      >
        Delete
      </button>
    </div>
  );
}