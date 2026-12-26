import React from "react";
import { View, Text, FlatList, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { useUser } from "@/context/UserContext";
import { useQuery } from "@tanstack/react-query";
import { legheQueries } from "@/queries/leghe";
import { Button } from "@/components/ui/Button";

export default function LegaScreen() {
  const router = useRouter();
  const { user } = useUser();
  const {
    data: leghe,
    isLoading,
    refetch,
  } = useQuery(legheQueries.listByUser(user?.id));

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text>Caricamento leghe...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background p-4">
      <View className="flex-row justify-between items-center mb-6 mt-2">
        <Text className="text-2xl font-bold">Le mie Leghe</Text>
        <Button
          label="+ Crea"
          size="sm"
          variant="primary"
          onPress={() => router.push("/(modals)/lega/create")}
        />
      </View>

      {!leghe || leghe.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-muted-foreground mb-4">
            Non partecipi ancora a nessuna lega.
          </Text>
          <Button
            label="Crea la tua prima Lega"
            onPress={() => router.push("/(modals)/lega/create")}
          />
        </View>
      ) : (
        <FlatList
          data={leghe}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refetch} />
          }
          renderItem={({ item }) => (
            <View className="bg-card p-4 rounded-lg border border-border mb-3 shadow-sm">
              <Text className="text-lg font-semibold text-card-foreground">
                {item.nome}
              </Text>
              <Text className="text-xs text-muted-foreground mt-1">
                Creata il: {new Date(item.creato_il).toLocaleDateString()}
              </Text>
              <Button
                label="Entra"
                variant="outline"
                size="sm"
                className="mt-3"
                onPress={() => {
                  router.push(`/(private)/lega/${item.id}`);
                }}
              />
            </View>
          )}
        />
      )}
    </View>
  );
}
