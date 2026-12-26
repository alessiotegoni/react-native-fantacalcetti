import React from "react";
import { View, Text } from "react-native";
import { Link, useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";

import { useUser } from "@/context/UserContext";

export default function LandingPage() {
  const router = useRouter();
  const { user } = useUser();

  return (
    <View className="flex-1 bg-primary items-center justify-center p-6">
      {/* Background hint: 'verde campo' (field green) - matches primary color often or custom
          Using inline style or className if configured.
          The user wanted 'verde campo + luci stadio'.
          For now simple green background.
      */}

      <View className="items-center mb-12">
        <Text className="text-4xl font-extrabold text-primary-foreground text-center mb-4 leading-tight">
          Fantacalcio{"\n"}Calcetto
        </Text>
        <Text className="text-lg text-primary-foreground/90 text-center font-medium">
          Fanta allenatori di te stessi!{"\n"}Gestisci voti, classifica e
          partite con i tuoi amici.
        </Text>
      </View>

      <View className="w-full gap-4 max-w-sm">
        <Button
          variant="secondary"
          label="Accedi"
          size="lg"
          onPress={() =>
            router.push(user ? "/(private)/(tabs)/home" : "/(auth)/login")
          }
        />

        <Link href="/(public)/crea-lega" asChild>
          <Button
            variant="outline"
            label="Crea Lega"
            className="border-primary-foreground text-primary-foreground active:bg-primary-foreground/10"
          />
        </Link>
      </View>
    </View>
  );
}
