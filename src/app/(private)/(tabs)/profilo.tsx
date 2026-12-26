import React from "react";
import { View, Text } from "react-native";
import { Button } from "@/components/ui/Button";
import { useSignOut } from "@/hooks/mutations/useAuth";

export default function ProfiloScreen() {
  const { mutate: signOut, isPending } = useSignOut();

  return (
    <View className="flex-1 items-center justify-center bg-background p-6">
      <Text className="text-xl font-bold mb-8">Profilo Utente</Text>
      <Button
        label="Logout"
        variant="destructive"
        onPress={() => signOut()}
        className="w-full"
        loading={isPending}
      />
    </View>
  );
}
