import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { legheKeys } from "@/queries/leghe";
import { Lega } from "@/types/models";
import { useRouter } from "expo-router";
import { Alert } from "react-native";

export function useCreateLega() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: ({ nome, creatoDa }: { nome: string; creatoDa: string }) =>
      api.lega.create(nome, creatoDa),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: legheKeys.all() });
      Alert.alert("Successo", "Lega creata con successo!");
      router.back();
    },
    onError: (error) => {
      Alert.alert("Errore", error.message);
    },
  });
}

export function useUpdateLega() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Lega> }) =>
      api.lega.update(id, updates),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: legheKeys.all() });
      queryClient.invalidateQueries({ queryKey: legheKeys.detail(id) });
    },
  });
}

export function useDeleteLega() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.lega.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: legheKeys.all() });
    },
  });
}
