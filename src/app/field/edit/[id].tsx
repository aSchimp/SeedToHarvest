import React, { useEffect, useState } from "react";
import { ScrollView, TouchableOpacity, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { eq } from "drizzle-orm";
import { FormField } from "../../../components/FormField";
import { showDeleteConfirm } from "../../../components/DeleteConfirm";
import { db } from "../../../db/client";
import { fields, fieldRecords } from "../../../db/schema";
import type { Field } from "../../../types";

export default function EditFieldScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const fieldId = parseInt(id || "0", 10);

  const [record, setRecord] = useState<Field | null>(null);
  const [fieldName, setFieldName] = useState("");
  const [fieldDescription, setFieldDescription] = useState("");
  const [sections, setSections] = useState("");

  useEffect(() => {
    const row = db.select().from(fields).where(eq(fields.id, fieldId)).get();
    if (row) {
      setRecord(row);
      setFieldName(row.fieldName);
      setFieldDescription(row.fieldDescription || "");
      setSections(row.sections || "");
    }
  }, [fieldId]);

  const handleSave = () => {
    db.update(fields).set({ fieldName: fieldName.trim(), fieldDescription, sections }).where(eq(fields.id, fieldId)).run();
    router.back();
  };

  const handleDelete = () => {
    showDeleteConfirm({
      title: "Delete Field",
      message: "This will also delete all field records for this field.",
      onConfirm: () => {
        if (record) {
          db.delete(fieldRecords).where(eq(fieldRecords.fieldName, record.fieldName)).run();
        }
        db.delete(fields).where(eq(fields.id, fieldId)).run();
        router.back();
      },
    });
  };

  if (!record) return <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Field Name" value={fieldName} onChangeText={setFieldName} />
      <FormField label="Description" value={fieldDescription} onChangeText={setFieldDescription} multiline numberOfLines={3} />
      <FormField label="Sections" value={sections} onChangeText={setSections} placeholder="Comma-separated" />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save changes" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save Changes</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleDelete} style={{ padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Delete field" accessibilityRole="button">
        <Text style={{ color: "#EF4444", fontSize: 16, fontWeight: "600" }}>Delete Field</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
