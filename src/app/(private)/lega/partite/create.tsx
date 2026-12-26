import React from "react";
import { View, Text, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useForm, Controller, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/Button";
import { FormInput } from "@/components/ui/FormInput";
import { useCreatePartita } from "@/hooks/mutations/usePartita";
import { stagioniQueries } from "@/queries/stagioni";
import { TipoPartita } from "@/types/models";

const createPartitaSchema = z.object({
  data: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Formato data non valido (YYYY-MM-DD)"),
  tipo: z
    .number()
    .refine((val) => [5, 7, 11].includes(val), "Tipo partita non valido"),
});

type CreatePartitaForm = z.infer<typeof createPartitaSchema>;

export default function CreatePartitaScreen() {
  const router = useRouter();
  const { legaId } = useLocalSearchParams<{ legaId: string }>();
  const { mutate: createPartita, isPending } = useCreatePartita();
  const { data: stagioneAttiva } = useQuery(stagioniQueries.active(legaId!));

  const form = useForm<CreatePartitaForm>({
    resolver: zodResolver(createPartitaSchema),
    defaultValues: {
      data: new Date().toISOString().split("T")[0],
      tipo: 5,
    },
  });

  const onSubmit = (data: CreatePartitaForm) => {
    if (!legaId || !stagioneAttiva) {
      Alert.alert(
        "Errore",
        "Nessuna stagione attiva trovata. Crea prima una stagione.",
      );
      return;
    }

    createPartita({
      lega_id: legaId,
      stagione_id: stagioneAttiva.id,
      data: data.data,
      tipo_partita: data.tipo as TipoPartita,
      nome: null,
      solo_squadra_a: false,
    });
  };

  return (
    <View className="flex-1 bg-background p-6 justify-center">
      <Text className="text-2xl font-bold mb-6 text-center">Nuova Partita</Text>

      <View className="gap-4">
        {/* Simplified Date Input for now */}
        <FormProvider {...form}>
          <FormInput<CreatePartitaForm> name="data" label="Data (YYYY-MM-DD)" />

          {/* Simple Type Selection */}
          <Controller
            control={form.control}
            name="tipo"
            render={({ field: { onChange, value } }) => (
              <View>
                <Text className="text-sm font-medium mb-2">Tipo Partita</Text>
                <View className="flex-row gap-2">
                  {[5, 7, 11].map((type) => (
                    <Button
                      key={type}
                      label={`${type} vs ${type}`}
                      variant={value === type ? "primary" : "outline"}
                      onPress={() => onChange(type)}
                      className="flex-1"
                    />
                  ))}
                </View>
              </View>
            )}
          />

          <View className="flex-row gap-4 mt-6">
            <Button
              label="Annulla"
              variant="ghost"
              className="flex-1"
              onPress={() => router.back()}
            />
            <Button
              label="Crea"
              loading={isPending}
              onPress={() => form.handleSubmit(onSubmit)()}
              className="flex-1"
            />
          </View>
        </FormProvider>
      </View>
    </View>
  );
}
