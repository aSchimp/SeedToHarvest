import React, { useState } from "react";
import { ScrollView, TouchableOpacity, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { FormField } from "../../../components/FormField";
import { UnitPicker } from "../../../components/UnitPicker";
import { db } from "../../../db/client";
import { salesRecords } from "../../../db/schema";
import { getNextSalesRecordId } from "../../../utils/ids";
import { validateForm, salesRecordSchema } from "../../../utils/validation";
import { todayISO } from "../../../utils/dates";

export default function NewSalesScreen() {
  const { plantingId } = useLocalSearchParams<{ plantingId: string }>();
  const router = useRouter();
  const plantingRecordId = parseInt(plantingId || "0", 10);

  const [date, setDate] = useState(todayISO());
  const [amount, setAmount] = useState("");
  const [amountUnit, setAmountUnit] = useState("");
  const [price, setPrice] = useState("");
  const [buyer, setBuyer] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const result = validateForm(salesRecordSchema, {
      date,
      amount,
      amountUnit,
      price: price ? parseFloat(price) : 0,
      buyer,
      notes,
    });
    if (!result.success) { setErrors(result.errors); return; }

    db.insert(salesRecords).values({
      salesRecordId: getNextSalesRecordId(),
      plantingRecordId,
      date,
      amount,
      amountUnit,
      price: price ? parseFloat(price) : 0,
      buyer,
      notes,
    }).run();
    router.back();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" error={errors.date} />
      <FormField label="Amount" value={amount} onChangeText={setAmount} keyboardType="numeric" />
      <UnitPicker value={amountUnit} onChange={setAmountUnit} />
      <FormField label="Price ($)" value={price} onChangeText={setPrice} keyboardType="decimal-pad" />
      <FormField label="Buyer" value={buyer} onChangeText={setBuyer} />
      <FormField label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={3} />

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save sale" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
