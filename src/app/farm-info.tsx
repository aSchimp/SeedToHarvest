import React, { useState, useEffect } from "react";
import { ScrollView, TouchableOpacity, Text, View, Switch } from "react-native";
import { useRouter } from "expo-router";
import { FormField } from "../components/FormField";
import { useAppSettings } from "../hooks/useDatabase";

export default function FarmInfoScreen() {
  const router = useRouter();
  const { settings, updateSettings } = useAppSettings();

  const [farmName, setFarmName] = useState("");
  const [farmOwner, setFarmOwner] = useState("");
  const [farmAddress1, setFarmAddress1] = useState("");
  const [farmAddress2, setFarmAddress2] = useState("");
  const [farmCity, setFarmCity] = useState("");
  const [farmState, setFarmState] = useState("");
  const [farmZipCode, setFarmZipCode] = useState("");
  const [farmRecordManager, setFarmRecordManager] = useState("");
  const [farmEmail, setFarmEmail] = useState("");
  const [farmPhone, setFarmPhone] = useState("");
  const [farmWebsite, setFarmWebsite] = useState("");
  const [reportIncludeFarmInfo, setReportIncludeFarmInfo] = useState(false);

  useEffect(() => {
    if (settings) {
      setFarmName(settings.farmName || "");
      setFarmOwner(settings.farmOwner || "");
      setFarmAddress1(settings.farmAddress1 || "");
      setFarmAddress2(settings.farmAddress2 || "");
      setFarmCity(settings.farmCity || "");
      setFarmState(settings.farmState || "");
      setFarmZipCode(settings.farmZipCode || "");
      setFarmRecordManager(settings.farmRecordManager || "");
      setFarmEmail(settings.farmEmail || "");
      setFarmPhone(settings.farmPhone || "");
      setFarmWebsite(settings.farmWebsite || "");
      setReportIncludeFarmInfo(settings.reportIncludeFarmInfo === 1);
    }
  }, [settings]);

  const handleSave = () => {
    updateSettings({
      farmName, farmOwner, farmAddress1, farmAddress2, farmCity, farmState, farmZipCode,
      farmRecordManager, farmEmail, farmPhone, farmWebsite,
      reportIncludeFarmInfo: reportIncludeFarmInfo ? 1 : 0,
    });
    router.back();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <FormField label="Farm Name" value={farmName} onChangeText={setFarmName} />
      <FormField label="Owner / Operator" value={farmOwner} onChangeText={setFarmOwner} />
      <FormField label="Address Line 1" value={farmAddress1} onChangeText={setFarmAddress1} />
      <FormField label="Address Line 2" value={farmAddress2} onChangeText={setFarmAddress2} />
      <FormField label="City" value={farmCity} onChangeText={setFarmCity} />
      <FormField label="State" value={farmState} onChangeText={setFarmState} />
      <FormField label="ZIP Code" value={farmZipCode} onChangeText={setFarmZipCode} keyboardType="number-pad" />
      <FormField label="Record Manager" value={farmRecordManager} onChangeText={setFarmRecordManager} />
      <FormField label="Email" value={farmEmail} onChangeText={setFarmEmail} keyboardType="email-address" />
      <FormField label="Phone" value={farmPhone} onChangeText={setFarmPhone} keyboardType="phone-pad" />
      <FormField label="Website" value={farmWebsite} onChangeText={setFarmWebsite} keyboardType="url" />

      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#FFFFFF", padding: 16, borderRadius: 8, marginBottom: 16, minHeight: 48 }}>
        <Text>Include farm info on reports</Text>
        <Switch value={reportIncludeFarmInfo} onValueChange={setReportIncludeFarmInfo} trackColor={{ true: "#2D5016" }} />
      </View>

      <TouchableOpacity onPress={handleSave} style={{ backgroundColor: "#2D5016", padding: 16, borderRadius: 12, alignItems: "center", marginBottom: 32, minHeight: 56, justifyContent: "center" }} accessibilityLabel="Save farm information" accessibilityRole="button">
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
