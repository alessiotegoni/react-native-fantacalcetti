import { queryOptions } from "@tanstack/react-query";
import { api } from "@/api/client";

export const partiteKeys = {
  listByLega: (legaId: string) => ["partite", "listByLega", legaId] as const,
  detail: (id: string) => ["partite", "detail", id] as const,
  giocatori: (partitaId: string) =>
    ["partite", "giocatori", partitaId] as const,
};

export const partiteQueries = {
  listByLega: (legaId: string) =>
    queryOptions({
      queryKey: partiteKeys.listByLega(legaId),
      queryFn: () => api.partita.getAllByLegaId(legaId),
      enabled: !!legaId,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: partiteKeys.detail(id),
      queryFn: () => api.partita.getById(id),
      enabled: !!id,
    }),
  giocatori: (partitaId: string) =>
    queryOptions({
      queryKey: partiteKeys.giocatori(partitaId),
      queryFn: () => api.giocatoriPartita.getByPartitaId(partitaId),
      enabled: !!partitaId,
    }),
};
