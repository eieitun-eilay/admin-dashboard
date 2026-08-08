import { useCommonQuery } from "@/common/hooks/useCommonQuery";
import { fetchUsers, User } from "../services/users";

export function useUsers() {
  return useCommonQuery<User[]>({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
}