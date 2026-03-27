import React from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { eq } from "drizzle-orm";
import { usePlantingRecords } from "../../hooks/useDatabase";
import { useSeasonYear } from "../../hooks/useSeasonYear";
import { db } from "../../db/client";
import { crops } from "../../db/schema";
import { cropTypeLabels, type CropTypeValue } from "../../constants/cropTypes";
import { plantingTypeLabels, type PlantingTypeValue } from "../../constants/plantingTypes";
import { EmptyState } from "../../components/EmptyState";
import { showDeleteConfirm } from "../../components/DeleteConfirm";
import { formatDate } from "../../utils/dates";

export default function CropDetailScreen() {
  const { id, cropName, cropType } = useLocalSearchParams<{
    id: string;
    cropName: string;
    cropType: string;
  }>();
  const router = useRouter();
  const { selectedYear } = useSeasonYear();
  const cropTypeNum = parseInt(cropType || "0", 10);
  const { records, refresh } = usePlantingRecords(
    cropName || "",
    selectedYear,
    cropTypeNum
  );

  const handleDeleteCrop = () => {
    showDeleteConfirm({
      title: "Delete Crop",
      message: `Delete "${cropName}" and all its planting records? This cannot be undone.`,
      onConfirm: () => {
        db.delete(crops)
          .where(eq(crops.id, parseInt(id || "0", 10)))
          .run();
        router.back();
      },
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      {/* Header Info */}
      <View
        style={{
          backgroundColor: "#FFFFFF",
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: "#E5E7EB",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View>
          <Text style={{ fontSize: 20, fontWeight: "700" }}>{cropName}</Text>
          <Text style={{ fontSize: 14, color: "#6B7280" }}>
            {cropTypeLabels[cropTypeNum as CropTypeValue]} | {selectedYear} Season
          </Text>
        </View>
        <TouchableOpacity
          onPress={handleDeleteCrop}
          style={{ padding: 8, minHeight: 48, minWidth: 48, justifyContent: "center", alignItems: "center" }}
          accessibilityLabel="Delete crop"
          accessibilityRole="button"
        >
          <Ionicons name="trash-outline" size={24} color="#EF4444" />
        </TouchableOpacity>
      </View>

      {/* Planting Records */}
      <FlatList
        data={records}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={
          records.length === 0 ? { flex: 1 } : { paddingVertical: 8 }
        }
        ListEmptyComponent={
          <EmptyState
            icon="leaf-outline"
            title="No Planting Records"
            message={`No records for ${cropName} in ${selectedYear}.`}
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/planting/${item.plantingRecordId}`)}
            style={{
              backgroundColor: "#FFFFFF",
              marginHorizontal: 16,
              marginVertical: 4,
              padding: 16,
              borderRadius: 12,
              minHeight: 56,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 2,
              elevation: 1,
            }}
            accessibilityRole="button"
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: "600" }}>
                  {item.cultivarName || "No cultivar"}
                </Text>
                <Text style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>
                  {formatDate(item.plantingDate)}
                  {item.location ? ` | ${item.location}` : ""}
                </Text>
                {item.plantingType !== 0 && (
                  <Text
                    style={{
                      fontSize: 11,
                      color: "#2D5016",
                      fontWeight: "600",
                      marginTop: 4,
                    }}
                  >
                    {plantingTypeLabels[item.plantingType as PlantingTypeValue]}
                  </Text>
                )}
              </View>
              <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
            </View>
          </TouchableOpacity>
        )}
      />

      {/* FAB */}
      <TouchableOpacity
        onPress={() =>
          router.push(
            `/planting/new?cropName=${encodeURIComponent(cropName || "")}&cropType=${cropType}`
          )
        }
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
        accessibilityLabel="Add new planting"
        accessibilityRole="button"
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}
