import React, { useEffect, useState } from "react";
import { ScrollView, TouchableOpacity, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { eq } from "drizzle-orm";
import { FormField } from "../../../components/FormField";
import { showDeleteConfirm } from "../../../components/DeleteConfirm";
import { db } from "../../../db/client";
import { miscRecords } from "../../../db/schema";
import type { MiscRecord } from "../../../types";

export default function EditMiscScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const recordId = parseInt(id || "0", 10);

  const [record, setRecord] = useState<MiscRecord | null>(null);
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const row = db.select().from(miscRecords).where(eq(miscRecords.id, recordId)).get();
    if (row) { setRecord(row); setDate(row.date); setDescription(row.description || ""); }
  }, [recordId]);

  const handleSave = () => {
    db.update(miscRecords).set({ date, description }).where(eq(miscRecords.id, recordId)).run();
    router.back();
  };

  const handleDelete = () => {
    showDeleteConfirm({
      onConfirm: () => { db.delete(miscRecords).where(eq(miscRecords.id, recordId)).run(); router.back(); },
    });
  };

  if (!record) return <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
      <FormField label="Description" value={description} onChangeText={setDescription} multiline numberOfLines={3} />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save changes" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save Changes</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleDelete} style={{ padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Delete record" accessibilityRole="button">
        <Text style={{ color: "#EF4444", fontSize: 16, fontWeight: "600" }}>Delete Record</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
