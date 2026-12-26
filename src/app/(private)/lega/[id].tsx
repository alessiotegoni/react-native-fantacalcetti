import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { legheQueries } from "@/queries/leghe";
import { giocatoriQueries } from "@/queries/giocatori";
import { partiteQueries } from "@/queries/partite";
import { stagioniQueries } from "@/queries/stagioni";
import { useCreateStagione } from "@/hooks/mutations/useStagione";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils";
import { Alert } from "react-native";

import { useTheme } from "@/hooks/use-theme";

export default function LegaDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState<
    "classifica" | "partite" | "giocatori"
  >("classifica");

  const { data: lega, isLoading: isLoadingLega } = useQuery(
    legheQueries.detail(id!),
  );
  const { data: stagioneAttiva, isLoading: isLoadingStagione } = useQuery(
    stagioniQueries.active(id!),
  );
  const { mutate: createStagione, isPending: isCreatingStagione } =
    useCreateStagione();
  // We'll need hooks for standings (derived from players/matches) later
  const { data: giocatori, isLoading: isLoadingGiocatori } = useQuery(
    giocatoriQueries.listByLega(id!),
  );
  const { data: partite, isLoading: isLoadingPartite } = useQuery(
    partiteQueries.listByLega(id!),
  );

  if (isLoadingLega || isLoadingGiocatori || isLoadingPartite) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (!lega) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text>Lega non trovata</Text>
        <Button label="Torna indietro" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="p-4 bg-card border-b border-border shadow-sm">
        <Text className="text-2xl font-bold text-center text-foreground">
          {lega.nome}
        </Text>
      </View>

      {/* Season Warning */}
      {!isLoadingStagione && !stagioneAttiva && (
        <View className="bg-yellow-50 p-2 border-b border-yellow-200 flex-row items-center justify-between px-4">
          <Text className="text-yellow-800 text-sm">
            Nessuna stagione attiva.
          </Text>
          <Button
            label="Inizia Stagione"
            size="sm"
            variant="outline"
            className="h-8"
            loading={isCreatingStagione}
            onPress={() => {
              createStagione({
                lega_id: id!,
                nome: `Stagione ${new Date().getFullYear()}`,
                inizio: new Date().toISOString(),
                fine: null,
              });
            }}
          />
        </View>
      )}

      {/* Tabs */}
      <View className="flex-row p-2 bg-muted/20">
        {["classifica", "partite", "giocatori"].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab as any)}
            className={cn(
              "flex-1 py-2 items-center justify-center rounded-md",
              activeTab === tab ? "bg-background shadow-sm" : "",
            )}
          >
            <Text
              className={cn(
                "font-medium capitalize",
                activeTab === tab ? "text-primary" : "text-muted-foreground",
              )}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView className="flex-1 p-4">
        {activeTab === "classifica" && (
          <View>
            <Text className="text-lg font-semibold mb-2">Classifica</Text>
            <Text className="text-muted-foreground">Work in progress...</Text>
            {/* TODO: Implement Standings Table */}
          </View>
        )}

        {activeTab === "partite" && (
          <View>
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-semibold">Partite</Text>
              <Button
                label="+ Nuova Partita"
                size="sm"
                onPress={() =>
                  router.push({
                    pathname: "/(modals)/partita/create",
                    params: { legaId: id },
                  })
                }
              />
            </View>

            {!partite || partite.length === 0 ? (
              <Text className="text-muted-foreground text-center py-8">
                Nessuna partita giocata.
              </Text>
            ) : (
              partite.map((partita) => (
                <TouchableOpacity
                  key={partita.id}
                  className="bg-card p-4 rounded-lg border border-border mb-3"
                  onPress={() =>
                    router.push(`/(private)/partita/${partita.id}`)
                  }
                >
                  <Text className="font-semibold">
                    {new Date(partita.data).toLocaleDateString()}
                  </Text>
                  <Text className="text-muted-foreground">
                    Tipo: {partita.tipo_partita} vs {partita.tipo_partita}
                  </Text>
                </TouchableOpacity>
              ))
            )}
          </View>
        )}

        {activeTab === "giocatori" && (
          <View>
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-semibold">Rosa</Text>
              {/* TODO: Add player functionality */}
              <Button
                label="+ Aggiungi"
                size="sm"
                variant="outline"
                onPress={() =>
                  router.push({
                    pathname: "/(modals)/giocatore/create",
                    params: { legaId: id },
                  })
                }
              />
            </View>
            {giocatori?.map((giocatore) => (
              <View
                key={giocatore.id}
                className="flex-row justify-between items-center bg-card p-3 rounded-md border border-border mb-2"
              >
                <Text className="font-medium">{giocatore.nome}</Text>
                {giocatore.is_admin && (
                  <Text className="text-xs text-primary bg-primary/10 px-2 py-1 rounded">
                    Admin
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
