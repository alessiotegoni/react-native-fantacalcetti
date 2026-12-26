import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { giocatoriKeys } from "@/queries/giocatori";
import { Giocatore } from "@/types/models";

export function useCreateGiocatore() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (giocatore: Omit<Giocatore, "id" | "creato_il">) =>
      api.giocatore.create(giocatore),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: giocatoriKeys.listByLega(variables.lega_id),
      });
    },
  });
}

export function useUpdateGiocatore() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      updates,
    }: {
      id: string;
      updates: Partial<Giocatore>;
    }) => api.giocatore.update(id, updates),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: giocatoriKeys.listByLega(data.lega_id),
      });
      queryClient.invalidateQueries({
        queryKey: giocatoriKeys.detail(data.id),
      });
    },
  });
}

export function useDeleteGiocatore() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, legaId }: { id: string; legaId: string }) =>
      api.giocatore.delete(id),
    onSuccess: (_, { legaId }) => {
      queryClient.invalidateQueries({
        queryKey: giocatoriKeys.listByLega(legaId),
      });
    },
  });
}
