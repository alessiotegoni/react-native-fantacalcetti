import React from "react";
import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { useUser } from "@/context/UserContext";

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useUser();

  return (
    <View className="flex-1 items-center justify-center bg-background p-4">
      <Text className="text-2xl font-bold mb-4">Benvenuto!</Text>
      <Text className="text-base text-gray-600 mb-8">
        Utente: {user?.email}
      </Text>
      <Button
        label="Partecipa a una Lega"
        variant="primary"
        className="mb-4 w-full"
        onPress={() => {
          /* TODO: Implement join flow */
        }}
      />
      <Button
        label="Crea Nuova Lega"
        variant="outline"
        className="w-full"
        onPress={() => router.push("/(modals)/lega/create")}
      />
    </View>
  );
}
