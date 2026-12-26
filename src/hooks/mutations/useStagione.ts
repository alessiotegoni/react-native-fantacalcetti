import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { stagioniKeys } from "@/queries/stagioni";
import { Stagione } from "@/types/models";
import { Alert } from "react-native";

export function useCreateStagione() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (stagione: Omit<Stagione, "id" | "creato_il" | "terminata">) =>
      api.stagione.create(stagione),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: stagioniKeys.list(data.lega_id),
      });
      queryClient.invalidateQueries({
        queryKey: stagioniKeys.active(data.lega_id),
      });
      Alert.alert("Successo", "Nuova stagione iniziata!");
    },
    onError: (e) => Alert.alert("Errore", e.message),
  });
}

export function useUpdateStagione() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Stagione> }) =>
      api.stagione.update(id, updates),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["stagioni", data.lega_id] });
      if (data.terminata !== undefined) {
        queryClient.invalidateQueries({
          queryKey: ["stagione_attiva", data.lega_id],
        });
      }
    },
  });
}
