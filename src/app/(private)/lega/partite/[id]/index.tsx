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
import { partiteQueries } from "@/queries/partite";
import { giocatoriQueries } from "@/queries/giocatori";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils";
import {
  useAddGiocatoreToPartita,
  useRemoveGiocatoreFromPartita,
  useUpdateGiocatorePartita,
} from "@/hooks/mutations/usePartita";
import { useTheme } from "@/hooks/use-theme";

export default function PartitaDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "formazioni" | "voti" | "dettagli"
  >("formazioni");

  const { data: partita, isLoading: isLoadingPartita } = useQuery(
    partiteQueries.detail(id!),
  );
  const { data: giocatoriPartita, isLoading: isLoadingGP } = useQuery(
    partiteQueries.giocatori(id!),
  );
  // We fetch all players in the league to allow adding them
  const { data: tuttiGiocatori } = useQuery(
    giocatoriQueries.listByLega(partita?.lega_id || ""),
  );

  // Mutations
  const { mutate: addGiocatore } = useAddGiocatoreToPartita();
  const { mutate: removeGiocatore } = useRemoveGiocatoreFromPartita();
  const { mutate: updateGiocatore } = useUpdateGiocatorePartita();
  const theme = useTheme();

  if (isLoadingPartita || isLoadingGP) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (!partita) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text>Partita non trovata</Text>
        <Button label="Torna indietro" onPress={() => router.back()} />
      </View>
    );
  }

  const handleAddPlayer = (giocatoreId: string) => {
    addGiocatore({
      partita_id: id!,
      giocatore_id: giocatoreId,
      squadra: "A", // Default to A, can switch later
      gol: 0,
      assist: 0,
    });
  };

  const handleRemovePlayer = (gpId: string) => {
    removeGiocatore({ id: gpId, partitaId: id! });
  };

  const handleSwitchTeam = (gpId: string, currentTeam: "A" | "B") => {
    updateGiocatore({
      id: gpId,
      partitaId: id!,
      updates: { squadra: currentTeam === "A" ? "B" : "A" },
    });
  };

  const notSelectedPlayers = tuttiGiocatori?.filter(
    (p) => !giocatoriPartita?.find((gp) => gp.giocatore_id === p.id),
  );

  const squadA = giocatoriPartita?.filter((gp) => gp.squadra === "A") || [];
  const squadB = giocatoriPartita?.filter((gp) => gp.squadra === "B") || [];

  return (
    <View className="flex-1 bg-background">
      <View className="p-4 bg-card border-b border-border shadow-sm">
        <Text className="text-xl font-bold text-center mb-1">
          {partita.tipo_partita} vs {partita.tipo_partita}
        </Text>
        <Text className="text-sm text-center text-muted-foreground">
          {new Date(partita.data).toLocaleDateString()}
        </Text>
      </View>

      <View className="flex-row p-2 bg-muted/20">
        {["formazioni", "voti", "dettagli"].map((tab) => (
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

      <ScrollView className="flex-1 p-4">
        {activeTab === "formazioni" && (
          <View>
            {/* Squadra A */}
            <View className="mb-6 bg-card rounded-lg p-3 border border-border">
              <Text className="font-bold text-lg mb-2 text-primary">
                Squadra A ({squadA.length})
              </Text>
              {squadA.map((gp) => (
                <View
                  key={gp.id}
                  className="flex-row justify-between items-center py-2 border-b border-gray-100 last:border-0"
                >
                  <Text className="font-medium">{gp.giocatore?.nome}</Text>
                  <View className="flex-row gap-2">
                    <Button
                      label="⇄"
                      size="sm"
                      variant="outline"
                      onPress={() => handleSwitchTeam(gp.id, "A")}
                    />
                    <Button
                      label="×"
                      size="sm"
                      variant="destructive"
                      onPress={() => handleRemovePlayer(gp.id)}
                    />
                  </View>
                </View>
              ))}
              {squadA.length === 0 && (
                <Text className="text-muted-foreground italic text-sm">
                  Nessun giocatore
                </Text>
              )}
            </View>

            {/* Squadra B */}
            <View className="mb-6 bg-card rounded-lg p-3 border border-border">
              <Text className="font-bold text-lg mb-2 text-secondary">
                Squadra B ({squadB.length})
              </Text>
              {squadB.map((gp) => (
                <View
                  key={gp.id}
                  className="flex-row justify-between items-center py-2 border-b border-gray-100 last:border-0"
                >
                  <Text className="font-medium">{gp.giocatore?.nome}</Text>
                  <View className="flex-row gap-2">
                    <Button
                      label="⇄"
                      size="sm"
                      variant="outline"
                      onPress={() => handleSwitchTeam(gp.id, "B")}
                    />
                    <Button
                      label="×"
                      size="sm"
                      variant="destructive"
                      onPress={() => handleRemovePlayer(gp.id)}
                    />
                  </View>
                </View>
              ))}
              {squadB.length === 0 && (
                <Text className="text-muted-foreground italic text-sm">
                  Nessun giocatore
                </Text>
              )}
            </View>

            {/* Add Players */}
            <View className="mt-4">
              <Text className="font-semibold mb-2">Aggiungi Giocatori</Text>
              <View className="flex-row flex-wrap gap-2">
                {notSelectedPlayers?.map((p) => (
                  <TouchableOpacity
                    key={p.id}
                    onPress={() => handleAddPlayer(p.id)}
                    className="bg-muted px-3 py-2 rounded-full border border-border"
                  >
                    <Text className="text-sm">{p.nome} +</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        )}

        {activeTab === "voti" && (
          <View className="items-center justify-center p-8">
            <Text className="text-muted-foreground">
              Sistema di voto in arrivo...
            </Text>
          </View>
        )}

        {activeTab === "dettagli" && (
          <View>
            <Text className="text-center text-muted-foreground mt-4">
              Nessun dettaglio extra.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
