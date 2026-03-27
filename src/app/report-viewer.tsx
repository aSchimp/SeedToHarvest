import React, { useEffect, useState } from "react";
import { View, ScrollView, TouchableOpacity, Text, ActivityIndicator } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { generateReportHtml, exportReportAsPdf } from "../utils/reportPdf";

export default function ReportViewerScreen() {
  const params = useLocalSearchParams<{
    cropReportType: string;
    fieldReportType: string;
    cropName: string;
    fieldName: string;
    includeFarmInfo: string;
    generateSummary: string;
    year: string;
  }>();

  const [html, setHtml] = useState("");
  const [loading, setLoading] = useState(true);
  const [plainText, setPlainText] = useState("");

  useEffect(() => {
    async function generate() {
      const reportHtml = await generateReportHtml({
        cropReportType: (params.cropReportType as any) || "allCrop",
        fieldReportType: (params.fieldReportType as any) || "none",
        cropName: params.cropName || "",
        fieldName: params.fieldName || "",
        includeFarmInfo: params.includeFarmInfo === "true",
        generateSummary: params.generateSummary === "true",
        year: parseInt(params.year || new Date().getFullYear().toString(), 10),
      });
      setHtml(reportHtml);
      // Simple html-to-text for preview
      setPlainText(
        reportHtml
          .replace(/<style[\s\S]*?<\/style>/gi, "")
          .replace(/<[^>]+>/g, "\n")
          .replace(/\n{3,}/g, "\n\n")
          .trim()
      );
      setLoading(false);
    }
    generate();
  }, []);

  const handleExportPdf = async () => {
    await exportReportAsPdf(html);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#2D5016" />
        <Text style={{ marginTop: 16, color: "#6B7280" }}>Generating report...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      {/* Export buttons */}
      <View style={{ flexDirection: "row", padding: 16, gap: 12 }}>
        <TouchableOpacity
          onPress={handleExportPdf}
          style={{ flex: 1, backgroundColor: "#2D5016", padding: 14, borderRadius: 8, flexDirection: "row", alignItems: "center", justifyContent: "center", minHeight: 48 }}
          accessibilityLabel="Export as PDF" accessibilityRole="button"
        >
          <Ionicons name="document" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>Export PDF</Text>
        </TouchableOpacity>
      </View>

      {/* Report preview */}
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={{ backgroundColor: "#FFFFFF", borderRadius: 12, padding: 16 }}>
          <Text style={{ fontSize: 14, lineHeight: 22, color: "#374151" }}>{plainText}</Text>
        </View>
      </ScrollView>
    </View>
  );
}
