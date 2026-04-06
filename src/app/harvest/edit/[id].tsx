import React, { useEffect, useState } from "react";
import { ScrollView, TouchableOpacity, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { eq } from "drizzle-orm";
import { FormField } from "../../../components/FormField";
import { UnitPicker } from "../../../components/UnitPicker";
import { PhotoPicker } from "../../../components/PhotoPicker";
import { showDeleteConfirm } from "../../../components/DeleteConfirm";
import { db } from "../../../db/client";
import { harvestRecords } from "../../../db/schema";
import type { HarvestRecord } from "../../../types";

export default function EditHarvestScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const recordId = parseInt(id || "0", 10);

  const [record, setRecord] = useState<HarvestRecord | null>(null);
  const [harvestDate, setHarvestDate] = useState("");
  const [harvestAmount, setHarvestAmount] = useState("");
  const [harvestAmountUnit, setHarvestAmountUnit] = useState("");
  const [notes, setNotes] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  useEffect(() => {
    const row = db.select().from(harvestRecords).where(eq(harvestRecords.id, recordId)).get();
    if (row) {
      setRecord(row);
      setHarvestDate(row.harvestDate);
      setHarvestAmount(row.harvestAmount || "");
      setHarvestAmountUnit(row.harvestAmountUnit || "");
      setNotes(row.notes || "");
      setPhotoUri(row.photoUri ?? null);
    }
  }, [recordId]);

  const handleSave = () => {
    db.update(harvestRecords).set({ harvestDate, harvestAmount, harvestAmountUnit, notes, photoUri }).where(eq(harvestRecords.id, recordId)).run();
    router.back();
  };

  const handleDelete = () => {
    showDeleteConfirm({
      title: "Delete Harvest Record",
      onConfirm: () => {
        db.delete(harvestRecords).where(eq(harvestRecords.id, recordId)).run();
        router.back();
      },
    });
  };

  if (!record) return <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Harvest Date" value={harvestDate} onChangeText={setHarvestDate} placeholder="YYYY-MM-DD" />
      <FormField label="Amount" value={harvestAmount} onChangeText={setHarvestAmount} keyboardType="numeric" />
      <UnitPicker value={harvestAmountUnit} onChange={setHarvestAmountUnit} />
      <FormField label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={3} />
      <PhotoPicker photoUri={photoUri} onPhotoSelected={setPhotoUri} />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save changes" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save Changes</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleDelete} style={{ padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Delete harvest record" accessibilityRole="button">
        <Text style={{ color: "#EF4444", fontSize: 16, fontWeight: "600" }}>Delete Record</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
