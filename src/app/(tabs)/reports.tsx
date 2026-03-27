import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useCrops, useFields } from "../../hooks/useDatabase";
import { useSeasonYear } from "../../hooks/useSeasonYear";

export default function ReportsScreen() {
  const router = useRouter();
  const { selectedYear } = useSeasonYear();
  const { crops } = useCrops();
  const { fields } = useFields();

  const [cropReportType, setCropReportType] = useState<
    "none" | "allCrop" | "cropReport"
  >("allCrop");
  const [selectedCrop, setSelectedCrop] = useState("");
  const [fieldReportType, setFieldReportType] = useState<
    "none" | "allField" | "fieldReport"
  >("none");
  const [selectedField, setSelectedField] = useState("");
  const [includeFarmInfo, setIncludeFarmInfo] = useState(false);
  const [generateSummary, setGenerateSummary] = useState(true);

  const handleGenerate = () => {
    const params = new URLSearchParams({
      cropReportType,
      fieldReportType,
      cropName: selectedCrop,
      fieldName: selectedField,
      includeFarmInfo: includeFarmInfo.toString(),
      generateSummary: generateSummary.toString(),
      year: selectedYear.toString(),
    });
    router.push(`/report-viewer?${params.toString()}`);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F9FAFB" }}
      contentContainerStyle={{ padding: 16 }}
    >
      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 16 }}>
        Generate Report for {selectedYear}
      </Text>

      {/* Crop Report Options */}
      <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 8 }}>
        Crop Records
      </Text>
      {(
        [
          { value: "allCrop", label: "All Crops" },
          { value: "cropReport", label: "Specific Crop" },
          { value: "none", label: "None" },
        ] as const
      ).map((option) => (
        <TouchableOpacity
          key={option.value}
          onPress={() => setCropReportType(option.value)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 12,
            backgroundColor:
              cropReportType === option.value ? "#F0FDF4" : "#FFFFFF",
            borderRadius: 8,
            marginBottom: 4,
            borderWidth: 1,
            borderColor:
              cropReportType === option.value ? "#2D5016" : "#E5E7EB",
            minHeight: 48,
          }}
          accessibilityRole="radio"
          accessibilityState={{ selected: cropReportType === option.value }}
        >
          <Ionicons
            name={
              cropReportType === option.value
                ? "radio-button-on"
                : "radio-button-off"
            }
            size={20}
            color={cropReportType === option.value ? "#2D5016" : "#9CA3AF"}
            style={{ marginRight: 12 }}
          />
          <Text>{option.label}</Text>
        </TouchableOpacity>
      ))}

      {cropReportType === "cropReport" && (
        <View style={{ marginTop: 8, marginBottom: 8 }}>
          {crops.map((crop) => (
            <TouchableOpacity
              key={crop.id}
              onPress={() => setSelectedCrop(crop.cropName)}
              style={{
                padding: 12,
                backgroundColor:
                  selectedCrop === crop.cropName ? "#F0FDF4" : "#FFFFFF",
                borderRadius: 8,
                marginBottom: 4,
                borderWidth: 1,
                borderColor:
                  selectedCrop === crop.cropName ? "#2D5016" : "#E5E7EB",
                minHeight: 48,
                justifyContent: "center",
              }}
              accessibilityRole="radio"
              accessibilityState={{ selected: selectedCrop === crop.cropName }}
            >
              <Text>{crop.cropName}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Field Report Options */}
      <Text
        style={{ fontSize: 16, fontWeight: "600", marginBottom: 8, marginTop: 16 }}
      >
        Field Records
      </Text>
      {(
        [
          { value: "allField", label: "All Fields" },
          { value: "fieldReport", label: "Specific Field" },
          { value: "none", label: "None" },
        ] as const
      ).map((option) => (
        <TouchableOpacity
          key={option.value}
          onPress={() => setFieldReportType(option.value)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 12,
            backgroundColor:
              fieldReportType === option.value ? "#F0FDF4" : "#FFFFFF",
            borderRadius: 8,
            marginBottom: 4,
            borderWidth: 1,
            borderColor:
              fieldReportType === option.value ? "#2D5016" : "#E5E7EB",
            minHeight: 48,
          }}
          accessibilityRole="radio"
          accessibilityState={{ selected: fieldReportType === option.value }}
        >
          <Ionicons
            name={
              fieldReportType === option.value
                ? "radio-button-on"
                : "radio-button-off"
            }
            size={20}
            color={fieldReportType === option.value ? "#2D5016" : "#9CA3AF"}
            style={{ marginRight: 12 }}
          />
          <Text>{option.label}</Text>
        </TouchableOpacity>
      ))}

      {fieldReportType === "fieldReport" && (
        <View style={{ marginTop: 8, marginBottom: 8 }}>
          {fields.map((field) => (
            <TouchableOpacity
              key={field.id}
              onPress={() => setSelectedField(field.fieldName)}
              style={{
                padding: 12,
                backgroundColor:
                  selectedField === field.fieldName ? "#F0FDF4" : "#FFFFFF",
                borderRadius: 8,
                marginBottom: 4,
                borderWidth: 1,
                borderColor:
                  selectedField === field.fieldName ? "#2D5016" : "#E5E7EB",
                minHeight: 48,
                justifyContent: "center",
              }}
              accessibilityRole="radio"
              accessibilityState={{
                selected: selectedField === field.fieldName,
              }}
            >
              <Text>{field.fieldName}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Toggles */}
      <View style={{ marginTop: 16 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 12,
            backgroundColor: "#FFFFFF",
            borderRadius: 8,
            marginBottom: 8,
            minHeight: 48,
          }}
        >
          <Text style={{ fontSize: 16 }}>Include Farm Info</Text>
          <Switch
            value={includeFarmInfo}
            onValueChange={setIncludeFarmInfo}
            trackColor={{ true: "#2D5016" }}
            accessibilityLabel="Include farm information in report"
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 12,
            backgroundColor: "#FFFFFF",
            borderRadius: 8,
            marginBottom: 8,
            minHeight: 48,
          }}
        >
          <Text style={{ fontSize: 16 }}>Generate Summary</Text>
          <Switch
            value={generateSummary}
            onValueChange={setGenerateSummary}
            trackColor={{ true: "#2D5016" }}
            accessibilityLabel="Generate summary section"
          />
        </View>
      </View>

      {/* Generate Button */}
      <TouchableOpacity
        onPress={handleGenerate}
        style={{
          backgroundColor: "#2D5016",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          marginTop: 16,
          marginBottom: 32,
          minHeight: 56,
          justifyContent: "center",
        }}
        accessibilityLabel="Generate report"
        accessibilityRole="button"
      >
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>
          Generate Report
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
