"use client";

import { useMemo } from "react";
import { ColumnDef } from "@tanstack/react-table";
import ButtonActions from "../components/table/buttonActions";

export type User = {
  id: string;
  name: string;
  email: string;
  role?: string;
  createdAt?: string;
};

type Props = {
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export function useUsersColumns({
  onEdit,
  onDelete,
}: Props) {
  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Name",
      },
      {
        accessorKey: "email",
        header: "Email",
      },
      {
        accessorKey: "role",
        header: "Role",
      },
      {
        accessorKey: "createdAt",
        header: "Created At",
      },
      {
        id: "actions",
        header: "Action",
        cell: ({ row }) => (
          <ButtonActions
            id={(row.original as User).id}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ),
      },
    ],
    [onEdit, onDelete]
  );

  return {
    columns,
  };
}