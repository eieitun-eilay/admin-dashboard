import { ColumnDef } from "@tanstack/react-table";
import ButtonActions from "../components/table/buttonActions";

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export function useUsersColumns({
  onEdit,
  onDelete,
}: {
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}) {
  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => {
        const { name, email } = row.original;
        return (
          <div className="flex items-center gap-3">
            {/* <img
              src={avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}`}
              alt={name}
              className="h-10 w-10 rounded-full object-cover"
            /> */}
            <div className="flex flex-col">
              <span className="font-semibold text-gray-900">{name}</span>
              <span className="text-xs text-gray-500">{email}</span>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "role",
      header: "Employee Role",
      cell: ({ row }) => (
        <span className="text-sm text-gray-600">{row.original.role}</span>
      ),
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <ButtonActions
          id={row.original.id}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ),
    },
  ];

  return { columns };
}