import React, { useState } from "react";
import { View, Text, TextInput, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { FormInput } from "@/components/ui/FormInput";
import { useCreateLega } from "@/hooks/mutations/useLega";
import { useUser } from "@/context/UserContext";

const createLegaSchema = z.object({
  nome: z.string().min(3, "Il nome deve avere almeno 3 caratteri"),
});

type CreateLegaForm = z.infer<typeof createLegaSchema>;

export default function CreateLegaScreen() {
  const { user } = useUser();
  const { mutate: createLega, isPending } = useCreateLega();

  const router = useRouter();

  const form = useForm<CreateLegaForm>({
    resolver: zodResolver(createLegaSchema),
    defaultValues: {
      nome: "",
    },
  });

  function onSubmit(data: CreateLegaForm) {
    if (!user) {
      router.push("/(auth)/login");
      return;
    }

    createLega({ nome: data.nome, creatoDa: user.id });
  }

  return (
    <View className="flex-1 bg-background p-6 justify-center">
      <Text className="text-2xl font-bold mb-6 text-center">
        Crea la tua Lega
      </Text>

      <FormProvider {...form}>
        <View className="gap-4">
          <FormInput<CreateLegaForm>
            name="nome"
            label="Nome della Lega"
            placeholder="Es. Fantacalcio 2024"
          />

          <View className="flex-row gap-4 mt-4">
            <Button
              label="Annulla"
              variant="ghost"
              className="flex-1"
              onPress={() => router.back()}
            />
            <Button
              label="Crea Lega"
              loading={isPending}
              onPress={() => form.handleSubmit(onSubmit)()}
              className="flex-1"
            />
          </View>
        </View>
      </FormProvider>
    </View>
  );
}
