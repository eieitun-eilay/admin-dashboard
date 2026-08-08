import { useQueryClient } from "@tanstack/react-query";

import { useCommonMutation } from "@/common/hooks/useCommonMutation";
import { createUser } from "../services/createUsers";



export function useCreateUser() {
  const queryClient = useQueryClient();

  return useCommonMutation({
    mutationFn: createUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
}