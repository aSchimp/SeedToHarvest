import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getPlantingHistory } from "../../../utils/plantingOperations";
import { plantingTypeLabels, type PlantingTypeValue } from "../../../constants/plantingTypes";
import { formatDate } from "../../../utils/dates";

export default function PlantingHistoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const plantingRecordId = parseInt(id || "0", 10);
  const history = getPlantingHistory(plantingRecordId);

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item, index }) => (
          <View style={{ flexDirection: "row", marginBottom: 8 }}>
            {/* Timeline line */}
            <View style={{ alignItems: "center", width: 32, marginRight: 12 }}>
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor:
                    item.plantingRecordId === plantingRecordId
                      ? "#2D5016"
                      : "#D1D5DB",
                  marginTop: 4,
                }}
              />
              {index < history.length - 1 && (
                <View
                  style={{
                    width: 2,
                    flex: 1,
                    backgroundColor: "#D1D5DB",
                    marginTop: 4,
                  }}
                />
              )}
            </View>

            {/* Card */}
            <TouchableOpacity
              onPress={() =>
                router.push(`/planting/${item.plantingRecordId}`)
              }
              style={{
                flex: 1,
                backgroundColor:
                  item.plantingRecordId === plantingRecordId
                    ? "#F0FDF4"
                    : "#FFFFFF",
                padding: 12,
                borderRadius: 8,
                borderWidth:
                  item.plantingRecordId === plantingRecordId ? 1 : 0,
                borderColor: "#2D5016",
                minHeight: 48,
              }}
              accessibilityRole="button"
            >
              <Text style={{ fontWeight: "600" }}>
                {plantingTypeLabels[item.plantingType as PlantingTypeValue]}
              </Text>
              <Text style={{ color: "#6B7280", fontSize: 13, marginTop: 2 }}>
                {formatDate(item.plantingDate)}
                {item.location ? ` | ${item.location}` : ""}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
