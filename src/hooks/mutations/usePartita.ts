import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { partiteKeys } from "@/queries/partite";
import { Partita, GiocatoriPartita } from "@/types/models";
import { useRouter } from "expo-router";
import { Alert } from "react-native";

export function useCreatePartita() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (partita: Omit<Partita, "id" | "creato_il" | "terminata">) =>
      api.partita.create(partita),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: partiteKeys.listByLega(variables.lega_id),
      });
      Alert.alert("Successo", "Partita creata!");
      router.back();
    },
    onError: (error) => {
      Alert.alert("Errore", error.message);
    },
  });
}

export function useUpdatePartita() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Partita> }) =>
      api.partita.update(id, updates),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: partiteKeys.listByLega(data.lega_id),
      });
      queryClient.invalidateQueries({ queryKey: partiteKeys.detail(data.id) });
    },
  });
}

export function useDeletePartita() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, legaId }: { id: string; legaId: string }) =>
      api.partita.delete(id),
    onSuccess: (_, { legaId }) => {
      queryClient.invalidateQueries({
        queryKey: partiteKeys.listByLega(legaId),
      });
    },
  });
}

// --- Giocatori Partita ---

export function useAddGiocatoreToPartita() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (item: Omit<GiocatoriPartita, "id" | "creato_il">) =>
      api.giocatoriPartita.add(item),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: partiteKeys.giocatori(variables.partita_id),
      });
    },
  });
}

export function useUpdateGiocatorePartita() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      partitaId,
      updates,
    }: {
      id: string;
      partitaId: string;
      updates: Partial<GiocatoriPartita>;
    }) => api.giocatoriPartita.update(id, updates),
    onSuccess: (_, { partitaId }) => {
      queryClient.invalidateQueries({
        queryKey: partiteKeys.giocatori(partitaId),
      });
    },
  });
}

export function useRemoveGiocatoreFromPartita() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, partitaId }: { id: string; partitaId: string }) =>
      api.giocatoriPartita.remove(id),
    onSuccess: (_, { partitaId }) => {
      queryClient.invalidateQueries({
        queryKey: partiteKeys.giocatori(partitaId),
      });
    },
  });
}
