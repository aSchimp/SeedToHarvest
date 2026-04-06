import React, { useState } from "react";
import { ScrollView, TouchableOpacity, Text, Alert } from "react-native";
import { useRouter } from "expo-router";
import { FormField } from "../../components/FormField";
import { db } from "../../db/client";
import { fields } from "../../db/schema";
import { validateForm, fieldSchema } from "../../utils/validation";

export default function NewFieldScreen() {
  const router = useRouter();
  const [fieldName, setFieldName] = useState("");
  const [fieldDescription, setFieldDescription] = useState("");
  const [sections, setSections] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const result = validateForm(fieldSchema, { fieldName: fieldName.trim(), fieldDescription, sections });
    if (!result.success) { setErrors(result.errors); return; }

    try {
      db.insert(fields).values({ fieldName: fieldName.trim(), fieldDescription, sections }).run();
      router.back();
    } catch {
      Alert.alert("Error", "A field with that name already exists.");
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Field Name" value={fieldName} onChangeText={setFieldName} placeholder="e.g., North Garden" error={errors.fieldName} />
      <FormField label="Description" value={fieldDescription} onChangeText={setFieldDescription} multiline numberOfLines={3} />
      <FormField label="Sections" value={sections} onChangeText={setSections} placeholder="Comma-separated: A, B, C" />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save field" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
