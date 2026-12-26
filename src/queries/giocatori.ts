import { queryOptions } from "@tanstack/react-query";
import { api } from "@/api/client";

export const giocatoriKeys = {
  listByLega: (legaId: string) => ["giocatori", "listByLega", legaId] as const,
  detail: (id: string) => ["giocatori", "detail", id] as const,
};

export const giocatoriQueries = {
  listByLega: (legaId: string) =>
    queryOptions({
      queryKey: giocatoriKeys.listByLega(legaId),
      queryFn: () => api.giocatore.getAllByLegaId(legaId),
      enabled: !!legaId,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: giocatoriKeys.detail(id),
      queryFn: () => api.giocatore.getById(id),
      enabled: !!id,
    }),
};
