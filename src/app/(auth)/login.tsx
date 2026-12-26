import React from "react";
import { View, Text } from "react-native";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { FormInput } from "@/components/ui/FormInput";
import { useSignInWithOtp } from "@/hooks/mutations/useAuth";

const formSchema = z.object({
  email: z.string().email({ message: "Inserisci una email valida" }),
});

type FormValues = z.infer<typeof formSchema>;

export default function LoginScreen() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "" },
  });

  const { mutate: sendOtp, isPending, error } = useSignInWithOtp();

  function onSubmit(data: FormValues) {
    sendOtp(data.email);
  }

  return (
    <View className="flex-1 bg-background p-6 justify-center">
      <Text className="text-3xl font-bold text-primary mb-2 text-center">
        Bentornato
      </Text>
      <Text className="text-muted-foreground text-center mb-8">
        Inserisci la tua email per accedere o registrarti
      </Text>

      <FormProvider {...form}>
        <View className="gap-4">
          <FormInput<FormValues>
            name="email"
            label="Email"
            placeholder="nome@esempio.com"
            autoCapitalize="none"
            keyboardType="email-address"
          />

          {error && (
            <Text className="text-destructive text-sm text-center">
              {error.message}
            </Text>
          )}

          <Button
            label="Invia Codice"
            onPress={() => form.handleSubmit(onSubmit)()}
            loading={isPending}
          />
        </View>
      </FormProvider>
    </View>
  );
}
