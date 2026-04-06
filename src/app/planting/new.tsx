import React, { useState } from "react";
import { View, ScrollView, TouchableOpacity, Text, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { FormField } from "../../components/FormField";
import { PhotoPicker } from "../../components/PhotoPicker";
import { useSeasonYear } from "../../hooks/useSeasonYear";
import { db } from "../../db/client";
import { plantingRecords } from "../../db/schema";
import { getNextPlantingRecordId } from "../../utils/ids";
import { validateForm, plantingRecordSchema } from "../../utils/validation";
import { todayISO } from "../../utils/dates";

export default function NewPlantingScreen() {
  const { cropName, cropType } = useLocalSearchParams<{
    cropName: string;
    cropType: string;
  }>();
  const router = useRouter();
  const { selectedYear } = useSeasonYear();

  const [cultivarName, setCultivarName] = useState("");
  const [plantingDate, setPlantingDate] = useState(todayISO());
  const [location, setLocation] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const result = validateForm(plantingRecordSchema, {
      cropName,
      cultivarName,
      plantingDate,
      location,
      amount,
      notes,
    });

    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    const cropTypeNum = parseInt(cropType || "0", 10);
    const nextId = getNextPlantingRecordId();

    db.insert(plantingRecords)
      .values({
        plantingRecordId: nextId,
        parentRecordId: -1,
        plantingType: 0,
        isActiveRecord: 1,
        cropName: cropName || "",
        year: selectedYear,
        perennialClosingYear: cropTypeNum === 2 ? selectedYear + 1000 : 9999,
        cultivarName,
        plantingDate,
        location,
        amount,
        notes,
        photoUri,
      })
      .run();

    router.back();
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F9FAFB" }}
      contentContainerStyle={{ padding: 16 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 14, color: "#6B7280", marginBottom: 16 }}>
        New planting for {cropName} ({selectedYear})
      </Text>

      <FormField
        label="Cultivar Name"
        value={cultivarName}
        onChangeText={setCultivarName}
        placeholder="e.g., Cherokee Purple"
        error={errors.cultivarName}
      />
      <FormField
        label="Planting Date"
        value={plantingDate}
        onChangeText={setPlantingDate}
        placeholder="YYYY-MM-DD"
        error={errors.plantingDate}
      />
      <FormField
        label="Location"
        value={location}
        onChangeText={setLocation}
        placeholder="e.g., Row 3, Greenhouse B"
        error={errors.location}
      />
      <FormField
        label="Amount"
        value={amount}
        onChangeText={setAmount}
        placeholder="e.g., 24 plants"
        error={errors.amount}
      />
      <FormField
        label="Notes"
        value={notes}
        onChangeText={setNotes}
        placeholder="Optional notes..."
        multiline
        numberOfLines={3}
      />
      <PhotoPicker photoUri={photoUri} onPhotoSelected={setPhotoUri} />

      <TouchableOpacity
        onPress={handleSave}
        style={{
          backgroundColor: "#2D5016",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          marginTop: 8,
          minHeight: 56,
          justifyContent: "center",
        }}
        accessibilityLabel="Save planting record"
        accessibilityRole="button"
      >
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>
          Save
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
