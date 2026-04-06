import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function SettingsScreen() {
  const router = useRouter();

  const menuItems = [
    {
      icon: "calendar" as const,
      label: "Growing Seasons",
      route: "/season" as const,
    },
    {
      icon: "business" as const,
      label: "Farm Information",
      route: "/farm-info" as const,
    },
    {
      icon: "cloud-download" as const,
      label: "Backup & Restore",
      route: "/backup" as const,
    },
    {
      icon: "information-circle" as const,
      label: "About",
      route: "/about" as const,
    },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F9FAFB" }}
      contentContainerStyle={{ padding: 16 }}
    >
      {menuItems.map((item) => (
        <TouchableOpacity
          key={item.label}
          onPress={() => router.push(item.route)}
          style={{
            backgroundColor: "#FFFFFF",
            padding: 16,
            borderRadius: 12,
            marginBottom: 8,
            flexDirection: "row",
            alignItems: "center",
            minHeight: 56,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
          }}
          accessibilityRole="button"
          accessibilityLabel={item.label}
        >
          <Ionicons
            name={item.icon}
            size={24}
            color="#2D5016"
            style={{ marginRight: 16 }}
          />
          <Text style={{ fontSize: 16, fontWeight: "500", flex: 1 }}>
            {item.label}
          </Text>
          <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
