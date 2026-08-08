import { useRouter } from "next/navigation";
import { useCommonMutation } from "@/common/hooks/useCommonMutation";

import {
  login,
  LoginRequest,
  AuthResponse,
} from "../services/auth";

export function useLogin() {
  const router = useRouter();

  return useCommonMutation<AuthResponse, LoginRequest>({
    mutationFn: login,

    onSuccess: () => {
      router.push("/users");
    },
  });
}