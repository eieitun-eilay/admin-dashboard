"use client";

import { useUsersColumns, User } from "../hooks/useUsersColumns";
import { DataTable } from "./table/dataTabel";

type Props = {
  data: User[];
  loading: boolean;
  error?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export default function UsersTable({
  data,
  loading,
  error,
  onEdit,
  onDelete,
}: Props) {
  const { columns } = useUsersColumns({
    onEdit,
    onDelete,
  });


  if (loading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return <p>Failed to load users</p>;
  }

  return (
    <DataTable
      columns={columns}
      data={data ?? []}
      loading={loading}
    />
  );
}