import React, { useEffect, useState } from "react";
import { View, ScrollView, TouchableOpacity, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { eq } from "drizzle-orm";
import { FormField } from "../../../components/FormField";
import { PhotoPicker } from "../../../components/PhotoPicker";
import { db } from "../../../db/client";
import { plantingRecords } from "../../../db/schema";
import { validateForm, plantingRecordSchema } from "../../../utils/validation";
import { updateCultivarNameWithChildren } from "../../../utils/plantingOperations";
import type { PlantingRecord } from "../../../types";

export default function EditPlantingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const plantingRecordId = parseInt(id || "0", 10);

  const [record, setRecord] = useState<PlantingRecord | null>(null);
  const [cultivarName, setCultivarName] = useState("");
  const [plantingDate, setPlantingDate] = useState("");
  const [location, setLocation] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const row = db
      .select()
      .from(plantingRecords)
      .where(eq(plantingRecords.plantingRecordId, plantingRecordId))
      .get();
    if (row) {
      setRecord(row);
      setCultivarName(row.cultivarName || "");
      setPlantingDate(row.plantingDate);
      setLocation(row.location || "");
      setAmount(row.amount || "");
      setNotes(row.notes || "");
      setPhotoUri(row.photoUri ?? null);
    }
  }, [plantingRecordId]);

  const handleSave = () => {
    if (!record) return;

    const result = validateForm(plantingRecordSchema, {
      cropName: record.cropName,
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

    // Update cultivar name through the entire chain if it changed
    if (cultivarName !== record.cultivarName) {
      updateCultivarNameWithChildren(cultivarName, plantingRecordId);
    }

    db.update(plantingRecords)
      .set({ cultivarName, plantingDate, location, amount, notes, photoUri })
      .where(eq(plantingRecords.plantingRecordId, plantingRecordId))
      .run();

    router.back();
  };

  if (!record) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F9FAFB" }}
      contentContainerStyle={{ padding: 16 }}
      keyboardShouldPersistTaps="handled"
    >
      <FormField
        label="Cultivar Name"
        value={cultivarName}
        onChangeText={setCultivarName}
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
        error={errors.location}
      />
      <FormField
        label="Amount"
        value={amount}
        onChangeText={setAmount}
        error={errors.amount}
      />
      <FormField
        label="Notes"
        value={notes}
        onChangeText={setNotes}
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
        accessibilityLabel="Save changes"
        accessibilityRole="button"
      >
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>
          Save Changes
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
