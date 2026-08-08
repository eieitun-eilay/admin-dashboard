import { useRouter } from "next/navigation";
import { useCommonMutation } from "@/common/hooks/useCommonMutation";

import {
  register,
  RegisterRequest,
  AuthResponse,
} from "../services/auth";

export function useRegister() {
  const router = useRouter();

  return useCommonMutation<AuthResponse, RegisterRequest>({
    mutationFn: register,

    onSuccess: () => {
      router.push("/auth/login"); // or "/login" depending on your routes
    },
  });
}