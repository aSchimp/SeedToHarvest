import React, { useState } from "react";
import { ScrollView, TouchableOpacity, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { FormField } from "../../../components/FormField";
import { db } from "../../../db/client";
import { miscRecords } from "../../../db/schema";
import { getNextMiscRecordId } from "../../../utils/ids";
import { validateForm, miscRecordSchema } from "../../../utils/validation";
import { todayISO } from "../../../utils/dates";

export default function NewMiscScreen() {
  const { plantingId } = useLocalSearchParams<{ plantingId: string }>();
  const router = useRouter();
  const plantingRecordId = parseInt(plantingId || "0", 10);

  const [date, setDate] = useState(todayISO());
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const result = validateForm(miscRecordSchema, { date, description });
    if (!result.success) { setErrors(result.errors); return; }

    db.insert(miscRecords).values({
      miscRecordId: getNextMiscRecordId(),
      plantingRecordId,
      date,
      description,
    }).run();
    router.back();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" error={errors.date} />
      <FormField label="Description" value={description} onChangeText={setDescription} multiline numberOfLines={3} error={errors.description} />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save record" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
