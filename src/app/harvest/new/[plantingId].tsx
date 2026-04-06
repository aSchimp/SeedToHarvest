import React, { useState } from "react";
import { ScrollView, TouchableOpacity, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { FormField } from "../../../components/FormField";
import { UnitPicker } from "../../../components/UnitPicker";
import { PhotoPicker } from "../../../components/PhotoPicker";
import { db } from "../../../db/client";
import { harvestRecords } from "../../../db/schema";
import { getNextHarvestRecordId } from "../../../utils/ids";
import { validateForm, harvestRecordSchema } from "../../../utils/validation";
import { todayISO } from "../../../utils/dates";

export default function NewHarvestScreen() {
  const { plantingId } = useLocalSearchParams<{ plantingId: string }>();
  const router = useRouter();
  const plantingRecordId = parseInt(plantingId || "0", 10);

  const [harvestDate, setHarvestDate] = useState(todayISO());
  const [harvestAmount, setHarvestAmount] = useState("");
  const [harvestAmountUnit, setHarvestAmountUnit] = useState("");
  const [notes, setNotes] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const result = validateForm(harvestRecordSchema, { harvestDate, harvestAmount, harvestAmountUnit, notes });
    if (!result.success) { setErrors(result.errors); return; }

    db.insert(harvestRecords).values({
      harvestRecordId: getNextHarvestRecordId(),
      plantingRecordId,
      harvestDate,
      harvestAmount,
      harvestAmountUnit,
      notes,
      photoUri,
    }).run();

    router.back();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Harvest Date" value={harvestDate} onChangeText={setHarvestDate} placeholder="YYYY-MM-DD" error={errors.harvestDate} />
      <FormField label="Amount" value={harvestAmount} onChangeText={setHarvestAmount} keyboardType="numeric" error={errors.harvestAmount} />
      <UnitPicker value={harvestAmountUnit} onChange={setHarvestAmountUnit} />
      <FormField label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={3} />
      <PhotoPicker photoUri={photoUri} onPhotoSelected={setPhotoUri} />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save harvest" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
