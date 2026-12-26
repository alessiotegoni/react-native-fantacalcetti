import { queryOptions } from "@tanstack/react-query";
import { api } from "@/api/client";

export const authKeys = {
  user: () => ["auth", "user"] as const,
};

export const authQueries = {
  user: () =>
    queryOptions({
      queryKey: authKeys.user(),
      queryFn: () => api.auth.getUser(),
    }),
  // Aggiunto per coerenza con il pattern del video: prefetch o check
};
