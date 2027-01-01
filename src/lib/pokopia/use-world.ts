import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchWorld } from "./server";

export function useWorld() {
  return useQuery({
    queryKey: ["world"],
    queryFn: () => fetchWorld(),
  });
}

export function useRefreshWorld() {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: ["world"] });
}
