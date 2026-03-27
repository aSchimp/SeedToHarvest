import React from "react";
import { View, Text, ScrollView } from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16, alignItems: "center" }}>
      <Text style={{ fontSize: 32, fontWeight: "700", color: "#2D5016", marginTop: 32 }}>
        Seed to Harvest
      </Text>
      <Text style={{ fontSize: 16, color: "#6B7280", marginTop: 8 }}>
        Version 2.0.0
      </Text>
      <Text style={{ fontSize: 14, color: "#6B7280", marginTop: 4 }}>
        Crop Records for Organic Farmers
      </Text>

      <View style={{ backgroundColor: "#FFFFFF", borderRadius: 12, padding: 20, marginTop: 32, width: "100%" }}>
        <Text style={{ fontSize: 14, color: "#374151", lineHeight: 22 }}>
          Seed to Harvest helps organic farmers track their crop records from planting through harvest and sales. Keep detailed records of plantings, inputs, harvests, and field activities all in one place.
        </Text>
      </View>

      <View style={{ backgroundColor: "#FFFFFF", borderRadius: 12, padding: 20, marginTop: 16, width: "100%" }}>
        <Text style={{ fontWeight: "600", marginBottom: 8 }}>Features</Text>
        <Text style={{ color: "#374151", lineHeight: 22 }}>
          {"\u2022"} Crop & cultivar tracking{"\n"}
          {"\u2022"} Planting records with pot-on & transplant chains{"\n"}
          {"\u2022"} Harvest, input, sales & misc record tracking{"\n"}
          {"\u2022"} Field management & field records{"\n"}
          {"\u2022"} Multi-year growing season support{"\n"}
          {"\u2022"} Photo attachments{"\n"}
          {"\u2022"} Comprehensive report generation with PDF export{"\n"}
          {"\u2022"} Backup & restore{"\n"}
          {"\u2022"} Works completely offline
        </Text>
      </View>

      <Text style={{ fontSize: 12, color: "#9CA3AF", marginTop: 32, marginBottom: 16 }}>
        By Alex Software Development{"\n"}
        Licensed under GPL-2.0
      </Text>
    </ScrollView>
  );
}
