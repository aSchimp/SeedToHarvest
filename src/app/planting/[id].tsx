import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { eq } from "drizzle-orm";
import { Ionicons } from "@expo/vector-icons";
import { db } from "../../db/client";
import * as schema from "../../db/schema";
import { useHarvestRecords, useInputRecords, useSalesRecords, useMiscRecords } from "../../hooks/useDatabase";
import { showDeleteConfirm } from "../../components/DeleteConfirm";
import { deletePlantingRecordCascade } from "../../utils/plantingOperations";
import { plantingTypeLabels, type PlantingTypeValue } from "../../constants/plantingTypes";
import { formatDate } from "../../utils/dates";
import type { PlantingRecord } from "../../types";

export default function PlantingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const plantingRecordId = parseInt(id || "0", 10);
  const [record, setRecord] = useState<PlantingRecord | null>(null);

  useEffect(() => {
    const row = db
      .select()
      .from(schema.plantingRecords)
      .where(eq(schema.plantingRecords.plantingRecordId, plantingRecordId))
      .get();
    setRecord(row ?? null);
  }, [plantingRecordId]);

  const { records: harvests, refresh: refreshHarvests } = useHarvestRecords(plantingRecordId);
  const { records: inputs, refresh: refreshInputs } = useInputRecords(plantingRecordId);
  const { records: sales, refresh: refreshSales } = useSalesRecords(plantingRecordId);
  const { records: miscs, refresh: refreshMiscs } = useMiscRecords(plantingRecordId);

  if (!record) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Record not found</Text>
      </View>
    );
  }

  const handleDelete = () => {
    showDeleteConfirm({
      title: "Delete Planting Record",
      message:
        "This will delete this record, all child records, and all associated harvests, inputs, sales, and misc records.",
      onConfirm: () => {
        deletePlantingRecordCascade(plantingRecordId);
        router.back();
      },
    });
  };

  const handleRemoveFromYear = () => {
    const settings = db.select().from(schema.appSettings).get();
    if (settings) {
      db.update(schema.plantingRecords)
        .set({ perennialClosingYear: settings.selectedSeasonYear })
        .where(eq(schema.plantingRecords.plantingRecordId, plantingRecordId))
        .run();
      router.back();
    }
  };

  const SectionHeader = ({
    title,
    onAdd,
    count,
  }: {
    title: string;
    onAdd: () => void;
    count: number;
  }) => (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 24,
        marginBottom: 8,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "600" }}>
        {title} ({count})
      </Text>
      <TouchableOpacity
        onPress={onAdd}
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 8,
          minHeight: 48,
        }}
        accessibilityLabel={`Add ${title.toLowerCase()}`}
        accessibilityRole="button"
      >
        <Ionicons name="add-circle" size={20} color="#2D5016" />
        <Text style={{ color: "#2D5016", marginLeft: 4, fontWeight: "600" }}>
          Add
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F9FAFB" }}
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Planting Info */}
      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 12,
          padding: 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 2,
          elevation: 2,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 22, fontWeight: "700" }}>
              {record.cultivarName || "No cultivar"}
            </Text>
            <Text style={{ fontSize: 14, color: "#6B7280", marginTop: 4 }}>
              {record.cropName} |{" "}
              {plantingTypeLabels[record.plantingType as PlantingTypeValue]}
            </Text>
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity
              onPress={() =>
                router.push(`/planting/edit/${plantingRecordId}`)
              }
              style={{ padding: 8, minHeight: 48, minWidth: 48, justifyContent: "center", alignItems: "center" }}
              accessibilityLabel="Edit planting record"
              accessibilityRole="button"
            >
              <Ionicons name="pencil" size={22} color="#2D5016" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleDelete}
              style={{ padding: 8, minHeight: 48, minWidth: 48, justifyContent: "center", alignItems: "center" }}
              accessibilityLabel="Delete planting record"
              accessibilityRole="button"
            >
              <Ionicons name="trash-outline" size={22} color="#EF4444" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ marginTop: 16, gap: 8 }}>
          <DetailRow label="Date" value={formatDate(record.plantingDate)} />
          <DetailRow label="Location" value={record.location || "-"} />
          <DetailRow label="Amount" value={record.amount || "-"} />
          {record.notes ? (
            <DetailRow label="Notes" value={record.notes} />
          ) : null}
        </View>

        {record.photoUri && (
          <Image
            source={{ uri: record.photoUri }}
            style={{
              width: "100%",
              height: 200,
              borderRadius: 8,
              marginTop: 16,
            }}
            resizeMode="cover"
            accessibilityLabel="Planting photo"
          />
        )}
      </View>

      {/* Actions */}
      <View style={{ flexDirection: "row", gap: 8, marginTop: 16 }}>
        <TouchableOpacity
          onPress={() =>
            router.push(
              `/planting/pot-on/${plantingRecordId}?cultivar=${encodeURIComponent(record.cultivarName || "")}&cropName=${encodeURIComponent(record.cropName)}&cropType=0`
            )
          }
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            padding: 12,
            borderRadius: 8,
            alignItems: "center",
            minHeight: 48,
            justifyContent: "center",
          }}
          accessibilityLabel="Create pot-on record"
          accessibilityRole="button"
        >
          <Text style={{ fontWeight: "600", color: "#2D5016" }}>Pot-On</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            router.push(
              `/planting/transplant/${plantingRecordId}?cultivar=${encodeURIComponent(record.cultivarName || "")}&cropName=${encodeURIComponent(record.cropName)}&cropType=0`
            )
          }
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            padding: 12,
            borderRadius: 8,
            alignItems: "center",
            minHeight: 48,
            justifyContent: "center",
          }}
          accessibilityLabel="Create transplant record"
          accessibilityRole="button"
        >
          <Text style={{ fontWeight: "600", color: "#2D5016" }}>
            Transplant
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            router.push(`/planting/history/${plantingRecordId}`)
          }
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            padding: 12,
            borderRadius: 8,
            alignItems: "center",
            minHeight: 48,
            justifyContent: "center",
          }}
          accessibilityLabel="View planting history"
          accessibilityRole="button"
        >
          <Text style={{ fontWeight: "600", color: "#2D5016" }}>History</Text>
        </TouchableOpacity>
      </View>

      {/* Harvest Records */}
      <SectionHeader
        title="Harvests"
        count={harvests.length}
        onAdd={() => router.push(`/harvest/new/${plantingRecordId}`)}
      />
      {harvests.map((h) => (
        <TouchableOpacity
          key={h.id}
          onPress={() => router.push(`/harvest/edit/${h.id}`)}
          style={{
            backgroundColor: "#FFFFFF",
            padding: 12,
            borderRadius: 8,
            marginBottom: 4,
            minHeight: 48,
          }}
          accessibilityRole="button"
        >
          <Text style={{ fontWeight: "500" }}>
            {formatDate(h.harvestDate)} - {h.harvestAmount || "?"}{" "}
            {h.harvestAmountUnit}
          </Text>
          {h.notes ? (
            <Text style={{ color: "#6B7280", fontSize: 12 }}>{h.notes}</Text>
          ) : null}
        </TouchableOpacity>
      ))}

      {/* Input Records */}
      <SectionHeader
        title="Inputs"
        count={inputs.length}
        onAdd={() => router.push(`/input/new/${plantingRecordId}`)}
      />
      {inputs.map((i) => (
        <TouchableOpacity
          key={i.id}
          onPress={() => router.push(`/input/edit/${i.id}`)}
          style={{
            backgroundColor: "#FFFFFF",
            padding: 12,
            borderRadius: 8,
            marginBottom: 4,
            minHeight: 48,
          }}
          accessibilityRole="button"
        >
          <Text style={{ fontWeight: "500" }}>
            {formatDate(i.inputDate)} - {i.inputDescription}
          </Text>
          {i.quantity ? (
            <Text style={{ color: "#6B7280", fontSize: 12 }}>
              Qty: {i.quantity}
            </Text>
          ) : null}
        </TouchableOpacity>
      ))}

      {/* Sales Records */}
      <SectionHeader
        title="Sales"
        count={sales.length}
        onAdd={() => router.push(`/sales/new/${plantingRecordId}`)}
      />
      {sales.map((s) => (
        <TouchableOpacity
          key={s.id}
          onPress={() => router.push(`/sales/edit/${s.id}`)}
          style={{
            backgroundColor: "#FFFFFF",
            padding: 12,
            borderRadius: 8,
            marginBottom: 4,
            minHeight: 48,
          }}
          accessibilityRole="button"
        >
          <Text style={{ fontWeight: "500" }}>
            {formatDate(s.date)} - {s.amount} {s.amountUnit} @ $
            {s.price?.toFixed(2)}
          </Text>
          {s.buyer ? (
            <Text style={{ color: "#6B7280", fontSize: 12 }}>
              Buyer: {s.buyer}
            </Text>
          ) : null}
        </TouchableOpacity>
      ))}

      {/* Misc Records */}
      <SectionHeader
        title="Misc"
        count={miscs.length}
        onAdd={() => router.push(`/misc/new/${plantingRecordId}`)}
      />
      {miscs.map((m) => (
        <TouchableOpacity
          key={m.id}
          onPress={() => router.push(`/misc/edit/${m.id}`)}
          style={{
            backgroundColor: "#FFFFFF",
            padding: 12,
            borderRadius: 8,
            marginBottom: 4,
            minHeight: 48,
          }}
          accessibilityRole="button"
        >
          <Text style={{ fontWeight: "500" }}>
            {formatDate(m.date)} - {m.description}
          </Text>
        </TouchableOpacity>
      ))}

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: "row" }}>
      <Text style={{ color: "#6B7280", width: 80 }}>{label}</Text>
      <Text style={{ flex: 1, fontWeight: "500" }}>{value}</Text>
    </View>
  );
}
