import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useFieldRecords } from "../../hooks/useDatabase";
import { useSeasonYear } from "../../hooks/useSeasonYear";
import { EmptyState } from "../../components/EmptyState";
import { formatDate } from "../../utils/dates";

export default function FieldDetailScreen() {
  const { id, fieldName } = useLocalSearchParams<{ id: string; fieldName: string }>();
  const router = useRouter();
  const { selectedYear } = useSeasonYear();
  const { records } = useFieldRecords(fieldName || "", selectedYear);

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <View style={{ backgroundColor: "#FFFFFF", padding: 16, borderBottomWidth: 1, borderBottomColor: "#E5E7EB", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <View>
          <Text style={{ fontSize: 20, fontWeight: "700" }}>{fieldName}</Text>
          <Text style={{ fontSize: 14, color: "#6B7280" }}>{selectedYear} Records</Text>
        </View>
        <TouchableOpacity onPress={() => router.push(`/field/edit/${id}`)} style={{ padding: 8, minHeight: 48, minWidth: 48, justifyContent: "center", alignItems: "center" }} accessibilityLabel="Edit field" accessibilityRole="button">
          <Ionicons name="pencil" size={22} color="#2D5016" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={records}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={records.length === 0 ? { flex: 1 } : { paddingVertical: 8 }}
        ListEmptyComponent={<EmptyState icon="document-text-outline" title="No Field Records" message={`No records for ${fieldName} in ${selectedYear}.`} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/field-record/edit/${item.id}`)}
            style={{ backgroundColor: "#FFFFFF", marginHorizontal: 16, marginVertical: 4, padding: 16, borderRadius: 12, minHeight: 56 }}
            accessibilityRole="button"
          >
            <Text style={{ fontWeight: "600" }}>{formatDate(item.date)}{item.section ? ` - ${item.section}` : ""}</Text>
            {item.description ? <Text style={{ color: "#6B7280", fontSize: 13, marginTop: 2 }} numberOfLines={2}>{item.description}</Text> : null}
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        onPress={() => router.push(`/field-record/new/${encodeURIComponent(fieldName || "")}`)}
        style={{ position: "absolute", bottom: 24, right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: "#2D5016", justifyContent: "center", alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 6 }}
        accessibilityLabel="Add field record" accessibilityRole="button"
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}
