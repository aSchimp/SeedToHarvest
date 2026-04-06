import React, { useEffect, useState } from "react";
import { View, ScrollView, TouchableOpacity, Text, Switch } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { eq } from "drizzle-orm";
import { FormField } from "../../../components/FormField";
import { PhotoPicker } from "../../../components/PhotoPicker";
import { useSeasonYear } from "../../../hooks/useSeasonYear";
import { db } from "../../../db/client";
import { plantingRecords } from "../../../db/schema";
import { getNextPlantingRecordId } from "../../../utils/ids";
import { todayISO } from "../../../utils/dates";
import type { PlantingRecord } from "../../../types";

export default function PotOnScreen() {
  const { parentId, cultivar, cropName, cropType } = useLocalSearchParams<{
    parentId: string;
    cultivar: string;
    cropName: string;
    cropType: string;
  }>();
  const router = useRouter();
  const { selectedYear } = useSeasonYear();
  const parentRecordId = parseInt(parentId || "0", 10);

  const [plantingDate, setPlantingDate] = useState(todayISO());
  const [location, setLocation] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [keepOriginalActive, setKeepOriginalActive] = useState(false);

  const handleSave = () => {
    const nextId = getNextPlantingRecordId();

    db.insert(plantingRecords)
      .values({
        plantingRecordId: nextId,
        parentRecordId: parentRecordId,
        plantingType: 1, // Pot-On
        isActiveRecord: 1,
        cropName: cropName || "",
        year: selectedYear,
        perennialClosingYear: 9999,
        cultivarName: cultivar || "",
        plantingDate,
        location,
        amount,
        notes,
        photoUri,
      })
      .run();

    // Deactivate parent unless keeping original active
    if (!keepOriginalActive) {
      db.update(plantingRecords)
        .set({ isActiveRecord: 0 })
        .where(eq(plantingRecords.plantingRecordId, parentRecordId))
        .run();
    }

    router.back();
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F9FAFB" }}
      contentContainerStyle={{ padding: 16 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 14, color: "#6B7280", marginBottom: 16 }}>
        Pot-On from: {cultivar || "Unknown"} ({cropName})
      </Text>

      <FormField label="Planting Date" value={plantingDate} onChangeText={setPlantingDate} placeholder="YYYY-MM-DD" />
      <FormField label="Location" value={location} onChangeText={setLocation} placeholder="e.g., 4-inch pots" />
      <FormField label="Amount" value={amount} onChangeText={setAmount} />
      <FormField label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={3} />
      <PhotoPicker photoUri={photoUri} onPhotoSelected={setPhotoUri} />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#FFFFFF",
          padding: 16,
          borderRadius: 8,
          marginBottom: 16,
          minHeight: 48,
        }}
      >
        <Text style={{ flex: 1 }}>Keep original planting active</Text>
        <Switch
          value={keepOriginalActive}
          onValueChange={setKeepOriginalActive}
          trackColor={{ true: "#2D5016" }}
          accessibilityLabel="Keep original planting active"
        />
      </View>

      <TouchableOpacity
        onPress={handleSave}
        style={{
          backgroundColor: "#2D5016",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          minHeight: 56,
          justifyContent: "center",
        }}
        accessibilityLabel="Save pot-on record"
        accessibilityRole="button"
      >
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
