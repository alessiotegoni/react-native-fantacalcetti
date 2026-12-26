import { Stack } from "expo-router";
import React from "react";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="login"
        options={{
          contentStyle: { backgroundColor: "#fff" },
          presentation: "formSheet",
          sheetAllowedDetents: [0.7],
          sheetCornerRadius: 30,
          sheetGrabberVisible: true,
          headerShadowVisible: false,
        }}
      />
      <Stack.Screen name="otp" />
    </Stack>
  );
}
