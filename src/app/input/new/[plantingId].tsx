import React, { useState } from "react";
import { ScrollView, TouchableOpacity, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { FormField } from "../../../components/FormField";
import { db } from "../../../db/client";
import { inputRecords } from "../../../db/schema";
import { getNextInputRecordId } from "../../../utils/ids";
import { validateForm, inputRecordSchema } from "../../../utils/validation";
import { todayISO } from "../../../utils/dates";

export default function NewInputScreen() {
  const { plantingId } = useLocalSearchParams<{ plantingId: string }>();
  const router = useRouter();
  const plantingRecordId = parseInt(plantingId || "0", 10);

  const [inputDescription, setInputDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [inputDate, setInputDate] = useState(todayISO());
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const result = validateForm(inputRecordSchema, { inputDescription, quantity, inputDate, notes });
    if (!result.success) { setErrors(result.errors); return; }

    db.insert(inputRecords).values({
      inputRecordId: getNextInputRecordId(),
      plantingRecordId,
      inputDescription,
      quantity,
      inputDate,
      notes,
    }).run();
    router.back();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Description" value={inputDescription} onChangeText={setInputDescription} placeholder="e.g., Fish emulsion fertilizer" error={errors.inputDescription} />
      <FormField label="Quantity" value={quantity} onChangeText={setQuantity} placeholder="e.g., 2 gallons" />
      <FormField label="Date" value={inputDate} onChangeText={setInputDate} placeholder="YYYY-MM-DD" error={errors.inputDate} />
      <FormField label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={3} />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save input record" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
