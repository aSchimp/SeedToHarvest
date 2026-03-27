import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message?: string;
}

export function EmptyState({
  icon = "leaf-outline",
  title,
  message,
}: EmptyStateProps) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 32,
      }}
    >
      <Ionicons name={icon} size={64} color="#9CA3AF" />
      <Text
        style={{
          fontSize: 18,
          fontWeight: "600",
          color: "#6B7280",
          marginTop: 16,
          textAlign: "center",
        }}
      >
        {title}
      </Text>
      {message && (
        <Text
          style={{
            fontSize: 14,
            color: "#9CA3AF",
            marginTop: 8,
            textAlign: "center",
          }}
        >
          {message}
        </Text>
      )}
    </View>
  );
}
