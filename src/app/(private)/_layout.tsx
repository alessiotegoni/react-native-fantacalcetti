import React, { useEffect } from "react";
import { Redirect, Slot } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { useUser } from "@/context/UserContext";
import { useTheme } from "@/hooks/use-theme";

export default function PrivateLayout() {
  const { user, isLoading } = useUser();
  const theme = useTheme();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/" />;
  }

  return <Slot />;
}
