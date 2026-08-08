import {
  useMutation,
  UseMutationOptions,
} from "@tanstack/react-query";

interface UseCommonMutationProps<TData, TVariables>
  extends Omit<
    UseMutationOptions<TData, Error, TVariables>,
    "mutationFn"
  > {
  mutationFn: (variables: TVariables) => Promise<TData>;
}

export function useCommonMutation<TData, TVariables>({
  mutationFn,
  ...options
}: UseCommonMutationProps<TData, TVariables>) {
  return useMutation({
    mutationFn,
    ...options,
  });
}