import React from "react";
import { View, Text } from "react-native";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocalSearchParams } from "expo-router";
import { Button } from "@/components/ui/Button";
import { FormInput } from "@/components/ui/FormInput";
import { useVerifyOtp } from "@/hooks/mutations/useAuth";

const formSchema = z.object({
  email: z.email(),
  token: z.string().length(8, { message: "Il codice deve essere di 6 cifre" }),
});

type FormValues = z.infer<typeof formSchema>;

export default function OtpScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email, token: "" },
  });

  const { mutate: verifyOtp, isPending, error } = useVerifyOtp();

  function onSubmit(data: FormValues) {
    verifyOtp({ email, token: data.token });
  }

  return (
    <View className="flex-1 bg-background p-6 justify-center">
      <Text className="text-2xl font-bold text-foreground mb-4 text-center">
        Inserisci Codice
      </Text>
      <Text className="text-muted-foreground text-center mb-8">
        Abbiamo inviato un codice a {email}
      </Text>

      <FormProvider {...form}>
        <View className="gap-4">
          <FormInput<FormValues>
            name="token"
            label="Codice OTP"
            placeholder="123456"
            keyboardType="number-pad"
            maxLength={8}
          />

          {error && (
            <Text className="text-destructive text-sm text-center">
              {error.message}
            </Text>
          )}

          <Button
            label="Verifica"
            onPress={() => form.handleSubmit(onSubmit)()}
            loading={isPending}
          />
        </View>
      </FormProvider>
    </View>
  );
}
