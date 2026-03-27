import React, { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { initializeDatabase } from "../db/client";
import { seedDatabase } from "../db/seed";
import { appSettings } from "../db/schema";
import { db } from "../db/client";
import { SeasonYearProvider } from "../hooks/useSeasonYear";
import { View, ActivityIndicator } from "react-native";

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [initialYear, setInitialYear] = useState(new Date().getFullYear());

  useEffect(() => {
    async function init() {
      await initializeDatabase();
      await seedDatabase();
      const settings = db.select().from(appSettings).get();
      if (settings) {
        setInitialYear(settings.selectedSeasonYear);
      }
      setReady(true);
    }
    init();
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#F9FAFB" }}>
        <ActivityIndicator size="large" color="#2D5016" />
      </View>
    );
  }

  return (
    <SeasonYearProvider initialYear={initialYear}>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#2D5016" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { fontWeight: "600" },
          contentStyle: { backgroundColor: "#F9FAFB" },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="crop/[id]" options={{ title: "Crop Records" }} />
        <Stack.Screen name="planting/[id]" options={{ title: "Planting Record" }} />
        <Stack.Screen name="planting/new" options={{ title: "New Planting" }} />
        <Stack.Screen name="planting/edit/[id]" options={{ title: "Edit Planting" }} />
        <Stack.Screen name="planting/history/[id]" options={{ title: "Planting History" }} />
        <Stack.Screen name="planting/pot-on/[parentId]" options={{ title: "New Pot-On" }} />
        <Stack.Screen name="planting/transplant/[parentId]" options={{ title: "New Transplant" }} />
        <Stack.Screen name="harvest/new/[plantingId]" options={{ title: "New Harvest" }} />
        <Stack.Screen name="harvest/edit/[id]" options={{ title: "Edit Harvest" }} />
        <Stack.Screen name="input/new/[plantingId]" options={{ title: "New Input" }} />
        <Stack.Screen name="input/edit/[id]" options={{ title: "Edit Input" }} />
        <Stack.Screen name="sales/new/[plantingId]" options={{ title: "New Sale" }} />
        <Stack.Screen name="sales/edit/[id]" options={{ title: "Edit Sale" }} />
        <Stack.Screen name="misc/new/[plantingId]" options={{ title: "New Record" }} />
        <Stack.Screen name="misc/edit/[id]" options={{ title: "Edit Record" }} />
        <Stack.Screen name="field/new" options={{ title: "New Field" }} />
        <Stack.Screen name="field/edit/[id]" options={{ title: "Edit Field" }} />
        <Stack.Screen name="field/[id]" options={{ title: "Field Records" }} />
        <Stack.Screen name="field-record/new/[fieldName]" options={{ title: "New Field Record" }} />
        <Stack.Screen name="field-record/edit/[id]" options={{ title: "Edit Field Record" }} />
        <Stack.Screen name="season/index" options={{ title: "Growing Seasons" }} />
        <Stack.Screen name="farm-info" options={{ title: "Farm Information" }} />
        <Stack.Screen name="report-viewer" options={{ title: "Report" }} />
        <Stack.Screen name="backup" options={{ title: "Backup & Restore" }} />
        <Stack.Screen name="about" options={{ title: "About" }} />
      </Stack>
    </SeasonYearProvider>
  );
}
