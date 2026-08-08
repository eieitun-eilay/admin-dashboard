import { useQueryClient } from "@tanstack/react-query";

import { useCommonMutation } from "@/common/hooks/useCommonMutation";
import { deleteUser } from "../services/users";

export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useCommonMutation<void, string>({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
