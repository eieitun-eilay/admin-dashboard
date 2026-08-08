import { useQueryClient } from "@tanstack/react-query";

import { useCommonMutation } from "@/common/hooks/useCommonMutation";
import { updateUser } from "../services/users";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useCommonMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
