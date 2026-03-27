import React, { useEffect, useState } from "react";
import { ScrollView, TouchableOpacity, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { eq } from "drizzle-orm";
import { FormField } from "../../../components/FormField";
import { UnitPicker } from "../../../components/UnitPicker";
import { showDeleteConfirm } from "../../../components/DeleteConfirm";
import { db } from "../../../db/client";
import { salesRecords } from "../../../db/schema";
import type { SalesRecord } from "../../../types";

export default function EditSalesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const recordId = parseInt(id || "0", 10);

  const [record, setRecord] = useState<SalesRecord | null>(null);
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [amountUnit, setAmountUnit] = useState("");
  const [price, setPrice] = useState("");
  const [buyer, setBuyer] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const row = db.select().from(salesRecords).where(eq(salesRecords.id, recordId)).get();
    if (row) {
      setRecord(row);
      setDate(row.date);
      setAmount(row.amount || "");
      setAmountUnit(row.amountUnit || "");
      setPrice(row.price?.toString() || "");
      setBuyer(row.buyer || "");
      setNotes(row.notes || "");
    }
  }, [recordId]);

  const handleSave = () => {
    db.update(salesRecords).set({ date, amount, amountUnit, price: price ? parseFloat(price) : 0, buyer, notes }).where(eq(salesRecords.id, recordId)).run();
    router.back();
  };

  const handleDelete = () => {
    showDeleteConfirm({
      onConfirm: () => { db.delete(salesRecords).where(eq(salesRecords.id, recordId)).run(); router.back(); },
    });
  };

  if (!record) return <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
      <FormField label="Amount" value={amount} onChangeText={setAmount} keyboardType="numeric" />
      <UnitPicker value={amountUnit} onChange={setAmountUnit} />
      <FormField label="Price ($)" value={price} onChangeText={setPrice} keyboardType="decimal-pad" />
      <FormField label="Buyer" value={buyer} onChangeText={setBuyer} />
      <FormField label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={3} />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save changes" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save Changes</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleDelete} style={{ padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Delete sale record" accessibilityRole="button">
        <Text style={{ color: "#EF4444", fontSize: 16, fontWeight: "600" }}>Delete Record</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
