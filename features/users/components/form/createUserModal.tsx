import { User } from "../../services/users";
import UserForm from "./userForm";

type Props = {
  open: boolean;
  onClose: () => void;
  user?: User;
};

export default function CreateUserModal({
  open,
  onClose,
  user,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-lg">
        <UserForm
          mode={user ? "edit" : "create"}
          user={user}
          onSuccess={onClose}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}
