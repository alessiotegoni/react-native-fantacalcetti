import { queryOptions } from "@tanstack/react-query";
import { api } from "@/api/client";

export const legheKeys = {
  all: () => ["leghe", "all"] as const,
  detail: (id: string) => ["leghe", "detail", id] as const,
  listByUser: (userId: string | undefined) =>
    ["leghe", "listByUser", userId] as const,
};

export const legheQueries = {
  all: () =>
    queryOptions({
      queryKey: legheKeys.all(),
      queryFn: () => api.lega.getAll(),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: legheKeys.detail(id),
      queryFn: () => api.lega.getById(id),
      enabled: !!id,
    }),
  listByUser: (userId: string | undefined) =>
    queryOptions({
      queryKey: legheKeys.listByUser(userId),
      queryFn: () =>
        userId ? api.lega.getForUser(userId) : Promise.resolve([]),
      enabled: !!userId,
    }),
};
