import React, { useState } from "react";
import { ScrollView, TouchableOpacity, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { FormField } from "../../../components/FormField";
import { PhotoPicker } from "../../../components/PhotoPicker";
import { useSeasonYear } from "../../../hooks/useSeasonYear";
import { db } from "../../../db/client";
import { fieldRecords } from "../../../db/schema";
import { getNextFieldRecordId } from "../../../utils/ids";
import { validateForm, fieldRecordSchema } from "../../../utils/validation";
import { todayISO } from "../../../utils/dates";

export default function NewFieldRecordScreen() {
  const { fieldName } = useLocalSearchParams<{ fieldName: string }>();
  const router = useRouter();
  const { selectedYear } = useSeasonYear();

  const [section, setSection] = useState("");
  const [date, setDate] = useState(todayISO());
  const [description, setDescription] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const result = validateForm(fieldRecordSchema, { fieldName: fieldName || "", section, date, description });
    if (!result.success) { setErrors(result.errors); return; }

    db.insert(fieldRecords).values({
      fieldRecordId: getNextFieldRecordId(),
      fieldName: fieldName || "",
      section,
      date,
      year: selectedYear,
      description,
      photoUri,
    }).run();
    router.back();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <Text style={{ fontSize: 14, color: "#6B7280", marginBottom: 16 }}>New record for {fieldName}</Text>
      <FormField label="Section" value={section} onChangeText={setSection} placeholder="Optional section" />
      <FormField label="Date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" error={errors.date} />
      <FormField label="Description" value={description} onChangeText={setDescription} multiline numberOfLines={4} />
      <PhotoPicker photoUri={photoUri} onPhotoSelected={setPhotoUri} />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save field record" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
