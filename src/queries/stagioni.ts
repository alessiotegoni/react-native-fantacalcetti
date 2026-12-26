import { queryOptions } from "@tanstack/react-query";
import { api } from "@/api/client";

export const stagioniKeys = {
  list: (legaId: string) => ["stagioni", "list", legaId] as const,
  active: (legaId: string) => ["stagioni", "active", legaId] as const,
};

export const stagioniQueries = {
  list: (legaId: string) =>
    queryOptions({
      queryKey: stagioniKeys.list(legaId),
      queryFn: () => api.stagione.getAllByLegaId(legaId),
      enabled: !!legaId,
    }),
  active: (legaId: string) =>
    queryOptions({
      queryKey: stagioniKeys.active(legaId),
      queryFn: () => api.stagione.getActiveByLegaId(legaId),
      enabled: !!legaId,
    }),
};
