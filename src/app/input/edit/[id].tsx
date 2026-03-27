import React, { useEffect, useState } from "react";
import { ScrollView, TouchableOpacity, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { eq } from "drizzle-orm";
import { FormField } from "../../../components/FormField";
import { showDeleteConfirm } from "../../../components/DeleteConfirm";
import { db } from "../../../db/client";
import { inputRecords } from "../../../db/schema";
import type { InputRecord } from "../../../types";

export default function EditInputScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const recordId = parseInt(id || "0", 10);

  const [record, setRecord] = useState<InputRecord | null>(null);
  const [inputDescription, setInputDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [inputDate, setInputDate] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const row = db.select().from(inputRecords).where(eq(inputRecords.id, recordId)).get();
    if (row) {
      setRecord(row);
      setInputDescription(row.inputDescription || "");
      setQuantity(row.quantity || "");
      setInputDate(row.inputDate);
      setNotes(row.notes || "");
    }
  }, [recordId]);

  const handleSave = () => {
    db.update(inputRecords).set({ inputDescription, quantity, inputDate, notes }).where(eq(inputRecords.id, recordId)).run();
    router.back();
  };

  const handleDelete = () => {
    showDeleteConfirm({
      onConfirm: () => { db.delete(inputRecords).where(eq(inputRecords.id, recordId)).run(); router.back(); },
    });
  };

  if (!record) return <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Description" value={inputDescription} onChangeText={setInputDescription} />
      <FormField label="Quantity" value={quantity} onChangeText={setQuantity} />
      <FormField label="Date" value={inputDate} onChangeText={setInputDate} placeholder="YYYY-MM-DD" />
      <FormField label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={3} />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save changes" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save Changes</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleDelete} style={{ padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Delete input record" accessibilityRole="button">
        <Text style={{ color: "#EF4444", fontSize: 16, fontWeight: "600" }}>Delete Record</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
