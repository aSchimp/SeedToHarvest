import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string | number;
  color?: string;
}

export function StatCard({
  icon,
  label,
  value,
  color = "#2D5016",
}: StatCardProps) {
  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        flex: 1,
        minWidth: 140,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
      }}
      accessibilityLabel={`${label}: ${value}`}
    >
      <Ionicons name={icon} size={24} color={color} />
      <Text
        style={{
          fontSize: 24,
          fontWeight: "700",
          color: "#111827",
          marginTop: 8,
        }}
      >
        {value}
      </Text>
      <Text style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>
        {label}
      </Text>
    </View>
  );
}
