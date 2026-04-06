import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { eq } from "drizzle-orm";
import { useGrowingSeasons } from "../../hooks/useDatabase";
import { useSeasonYear } from "../../hooks/useSeasonYear";
import { showDeleteConfirm } from "../../components/DeleteConfirm";
import { db } from "../../db/client";
import { growingSeasons } from "../../db/schema";

export default function SeasonScreen() {
  const { seasons, refresh } = useGrowingSeasons();
  const { selectedYear, setSelectedYear } = useSeasonYear();
  const [showAdd, setShowAdd] = useState(false);
  const [newYear, setNewYear] = useState(new Date().getFullYear().toString());

  const handleAdd = () => {
    const year = parseInt(newYear, 10);
    if (isNaN(year) || year < 1900 || year > 2100) {
      Alert.alert("Invalid Year", "Please enter a valid year.");
      return;
    }
    try {
      db.insert(growingSeasons).values({ year }).run();
      setShowAdd(false);
      refresh();
    } catch {
      Alert.alert("Error", "This year already exists.");
    }
  };

  const handleDelete = (id: number, year: number) => {
    if (year === selectedYear) {
      Alert.alert("Cannot Delete", "You cannot delete the currently selected season.");
      return;
    }
    showDeleteConfirm({
      title: "Delete Season",
      message: `Delete the ${year} growing season?`,
      onConfirm: () => {
        db.delete(growingSeasons).where(eq(growingSeasons.id, id)).run();
        refresh();
      },
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      {showAdd && (
        <View style={{ backgroundColor: "#FFFFFF", padding: 16, borderBottomWidth: 1, borderBottomColor: "#E5E7EB" }}>
          <TextInput
            style={{ borderWidth: 1, borderColor: "#D1D5DB", borderRadius: 8, padding: 12, fontSize: 16, marginBottom: 8, minHeight: 48 }}
            placeholder="Year (e.g., 2026)"
            placeholderTextColor="#9CA3AF"
            value={newYear}
            onChangeText={setNewYear}
            keyboardType="number-pad"
            accessibilityLabel="Year"
          />
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity onPress={() => setShowAdd(false)} style={{ flex: 1, padding: 12, borderRadius: 8, backgroundColor: "#F3F4F6", alignItems: "center", minHeight: 48, justifyContent: "center" }} accessibilityRole="button">
              <Text style={{ color: "#6B7280", fontWeight: "600" }}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleAdd} style={{ flex: 1, padding: 12, borderRadius: 8, backgroundColor: "#2D5016", alignItems: "center", minHeight: 48, justifyContent: "center" }} accessibilityRole="button">
              <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <FlatList
        data={seasons}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: "#FFFFFF", marginHorizontal: 16, marginVertical: 4, padding: 16, borderRadius: 12, flexDirection: "row", alignItems: "center", minHeight: 56, borderWidth: item.year === selectedYear ? 2 : 0, borderColor: "#2D5016" }}>
            <TouchableOpacity onPress={() => setSelectedYear(item.year)} style={{ flex: 1 }} accessibilityLabel={`Select ${item.year}`} accessibilityRole="button">
              <Text style={{ fontSize: 18, fontWeight: item.year === selectedYear ? "700" : "400" }}>
                {item.year} {item.year === selectedYear ? "(Active)" : ""}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(item.id, item.year)} style={{ padding: 8, minHeight: 48, minWidth: 48, justifyContent: "center", alignItems: "center" }} accessibilityLabel={`Delete ${item.year}`} accessibilityRole="button">
              <Ionicons name="trash-outline" size={20} color="#EF4444" />
            </TouchableOpacity>
          </View>
        )}
      />

      {!showAdd && (
        <TouchableOpacity onPress={() => setShowAdd(true)} style={{ position: "absolute", bottom: 24, right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: "#2D5016", justifyContent: "center", alignItems: "center", elevation: 6 }} accessibilityLabel="Add season" accessibilityRole="button">
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
}
