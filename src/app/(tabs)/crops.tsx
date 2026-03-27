import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useCrops } from "../../hooks/useDatabase";
import { db } from "../../db/client";
import { crops } from "../../db/schema";
import { cropTypeLabels, type CropTypeValue } from "../../constants/cropTypes";
import { EmptyState } from "../../components/EmptyState";
import { validateForm, cropSchema } from "../../utils/validation";

export default function CropsScreen() {
  const router = useRouter();
  const { crops: cropList, refresh } = useCrops();
  const [showNewForm, setShowNewForm] = useState(false);
  const [newCropName, setNewCropName] = useState("");
  const [newCropType, setNewCropType] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleCreate = () => {
    const result = validateForm(cropSchema, {
      cropName: newCropName.trim(),
      cropType: newCropType,
    });

    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    try {
      db.insert(crops)
        .values({
          cropName: newCropName.trim(),
          cropType: newCropType,
          defaultAmountUnit: "",
        })
        .run();
      setNewCropName("");
      setNewCropType(0);
      setShowNewForm(false);
      setErrors({});
      refresh();
    } catch {
      Alert.alert("Error", "A crop with that name already exists.");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      {/* New Crop Form */}
      {showNewForm && (
        <View
          style={{
            backgroundColor: "#FFFFFF",
            padding: 16,
            borderBottomWidth: 1,
            borderBottomColor: "#E5E7EB",
          }}
        >
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: errors.cropName ? "#EF4444" : "#D1D5DB",
              borderRadius: 8,
              padding: 12,
              fontSize: 16,
              marginBottom: 8,
              minHeight: 48,
            }}
            placeholder="Crop name"
            placeholderTextColor="#9CA3AF"
            value={newCropName}
            onChangeText={setNewCropName}
            accessibilityLabel="Crop name"
          />
          {errors.cropName && (
            <Text style={{ color: "#EF4444", fontSize: 12, marginBottom: 8 }}>
              {errors.cropName}
            </Text>
          )}
          <View style={{ flexDirection: "row", gap: 8, marginBottom: 12 }}>
            {([0, 1, 2] as CropTypeValue[]).map((type) => (
              <TouchableOpacity
                key={type}
                onPress={() => setNewCropType(type)}
                style={{
                  flex: 1,
                  padding: 10,
                  borderRadius: 8,
                  borderWidth: 2,
                  borderColor: newCropType === type ? "#2D5016" : "#D1D5DB",
                  backgroundColor:
                    newCropType === type ? "#F0FDF4" : "#FFFFFF",
                  alignItems: "center",
                  minHeight: 48,
                  justifyContent: "center",
                }}
                accessibilityLabel={cropTypeLabels[type]}
                accessibilityRole="button"
                accessibilityState={{ selected: newCropType === type }}
              >
                <Text
                  style={{
                    fontWeight: newCropType === type ? "700" : "400",
                    color: newCropType === type ? "#2D5016" : "#6B7280",
                  }}
                >
                  {cropTypeLabels[type]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity
              onPress={() => {
                setShowNewForm(false);
                setErrors({});
              }}
              style={{
                flex: 1,
                padding: 12,
                borderRadius: 8,
                backgroundColor: "#F3F4F6",
                alignItems: "center",
                minHeight: 48,
                justifyContent: "center",
              }}
              accessibilityLabel="Cancel"
              accessibilityRole="button"
            >
              <Text style={{ color: "#6B7280", fontWeight: "600" }}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleCreate}
              style={{
                flex: 1,
                padding: 12,
                borderRadius: 8,
                backgroundColor: "#2D5016",
                alignItems: "center",
                minHeight: 48,
                justifyContent: "center",
              }}
              accessibilityLabel="Save crop"
              accessibilityRole="button"
            >
              <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Crop List */}
      <FlatList
        data={cropList}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={
          cropList.length === 0 ? { flex: 1 } : { paddingVertical: 8 }
        }
        ListEmptyComponent={
          <EmptyState
            icon="leaf-outline"
            title="No Crops Yet"
            message="Add your first crop to get started."
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push(
                `/crop/${item.id}?cropName=${encodeURIComponent(item.cropName)}&cropType=${item.cropType}`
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
            accessibilityLabel={`${item.cropName}, ${cropTypeLabels[item.cropType as CropTypeValue]}`}
          >
            <Ionicons
              name="leaf"
              size={24}
              color="#2D5016"
              style={{ marginRight: 12 }}
            />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: "600" }}>
                {item.cropName}
              </Text>
              <Text style={{ fontSize: 12, color: "#6B7280" }}>
                {cropTypeLabels[item.cropType as CropTypeValue]}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
          </TouchableOpacity>
        )}
      />

      {/* FAB */}
      {!showNewForm && (
        <TouchableOpacity
          onPress={() => setShowNewForm(true)}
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
          accessibilityLabel="Add new crop"
          accessibilityRole="button"
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
}
