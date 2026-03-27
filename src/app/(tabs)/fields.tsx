import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useFields } from "../../hooks/useDatabase";
import { EmptyState } from "../../components/EmptyState";

export default function FieldsScreen() {
  const router = useRouter();
  const { fields, refresh } = useFields();

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <FlatList
        data={fields}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={
          fields.length === 0 ? { flex: 1 } : { paddingVertical: 8 }
        }
        ListEmptyComponent={
          <EmptyState
            icon="grid-outline"
            title="No Fields Yet"
            message="Add your first field to start tracking field records."
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push(
                `/field/${item.id}?fieldName=${encodeURIComponent(item.fieldName)}`
              )
            }
            style={{
              backgroundColor: "#FFFFFF",
              marginHorizontal: 16,
              marginVertical: 4,
              padding: 16,
              borderRadius: 12,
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
            accessibilityLabel={item.fieldName}
          >
            <Ionicons
              name="grid"
              size={24}
              color="#2D5016"
              style={{ marginRight: 12 }}
            />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: "600" }}>
                {item.fieldName}
              </Text>
              {item.fieldDescription ? (
                <Text
                  style={{ fontSize: 12, color: "#6B7280" }}
                  numberOfLines={1}
                >
                  {item.fieldDescription}
                </Text>
              ) : null}
            </View>
            <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        onPress={() => router.push("/field/new")}
        style={{
          position: "absolute",
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: "#2D5016",
          justifyContent: "center",
          alignItems: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 6,
        }}
        accessibilityLabel="Add new field"
        accessibilityRole="button"
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}
