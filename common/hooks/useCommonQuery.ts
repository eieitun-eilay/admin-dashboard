import { QueryKey, useQuery, UseQueryOptions } from "@tanstack/react-query";


interface UseCommonQueryProps<TData>
  extends Omit<UseQueryOptions<TData>, "queryKey" | "queryFn"> {
  queryKey: QueryKey;
  queryFn: () => Promise<TData>;
}

export function useCommonQuery<TData>({
  queryKey,
  queryFn,
  ...options
}: UseCommonQueryProps<TData>) {
  return useQuery({
    queryKey,
    queryFn,
    ...options,
  });
}