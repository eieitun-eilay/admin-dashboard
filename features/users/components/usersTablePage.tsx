'use client';
import { useMemo, useState } from "react";
import { useUsers } from "../hooks/useUsers";
import { useDeleteUser } from "../hooks/useUsersDelete";
import { User } from "../services/users";
import CreateUserModal from "./form/createUserModal";
import UsersTable from "./usersTable";

export default function UsersTablePage() {
  const { data, isLoading, isError } = useUsers();
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const deleteUserMutation = useDeleteUser();

  const users = useMemo<User[]>(() => data ?? [], [data]);

  function handleCreate() {
    setSelectedUser(null);
    setOpen(true);
  }

  function handleEdit(id: string) {
    const user = users.find((item) => item.id === id);

    if (user) {
      setSelectedUser(user);
      setOpen(true);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    await deleteUserMutation.mutateAsync(id);
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Users</h1>

        <button
          onClick={handleCreate}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Create User
        </button>
      </div>

      <CreateUserModal
        open={open}
        user={selectedUser ?? undefined}
        onClose={() => setOpen(false)}
      />

      <UsersTable
        data={users}
        loading={isLoading}
        error={isError}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
