import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { shareBackup, pickAndRestoreBackup } from "../utils/backup";

export default function BackupScreen() {
  const [loading, setLoading] = useState(false);

  const handleBackup = async () => {
    setLoading(true);
    try {
      await shareBackup();
    } catch (err) {
      Alert.alert("Backup Error", "Failed to create backup. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async () => {
    Alert.alert(
      "Restore Data",
      "This will replace ALL current data with the backup data. This cannot be undone. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Restore",
          style: "destructive",
          onPress: async () => {
            setLoading(true);
            try {
              const success = await pickAndRestoreBackup();
              if (success) {
                Alert.alert("Success", "Data restored successfully. Please restart the app.");
              }
            } catch (err) {
              Alert.alert("Restore Error", "Failed to restore backup. The file may be invalid.");
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} contentContainerStyle={{ padding: 16 }}>
      {loading && (
        <View style={{ padding: 16, alignItems: "center" }}>
          <ActivityIndicator size="large" color="#2D5016" />
        </View>
      )}

      <Text style={{ fontSize: 16, color: "#374151", marginBottom: 24, lineHeight: 24 }}>
        Back up your farm data to a JSON file that you can save to your device, email, or cloud storage. You can restore from a backup at any time.
      </Text>

      <TouchableOpacity
        onPress={handleBackup}
        disabled={loading}
        style={{ backgroundColor: "#2D5016", padding: 20, borderRadius: 12, flexDirection: "row", alignItems: "center", marginBottom: 16, minHeight: 64 }}
        accessibilityLabel="Create and share backup" accessibilityRole="button"
      >
        <Ionicons name="cloud-upload" size={28} color="#FFFFFF" style={{ marginRight: 16 }} />
        <View style={{ flex: 1 }}>
          <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>Create Backup</Text>
          <Text style={{ color: "#D1FAE5", fontSize: 13, marginTop: 2 }}>Export all data as JSON</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleRestore}
        disabled={loading}
        style={{ backgroundColor: "#FFFFFF", padding: 20, borderRadius: 12, flexDirection: "row", alignItems: "center", marginBottom: 16, minHeight: 64, borderWidth: 1, borderColor: "#D1D5DB" }}
        accessibilityLabel="Restore from backup" accessibilityRole="button"
      >
        <Ionicons name="cloud-download" size={28} color="#2D5016" style={{ marginRight: 16 }} />
        <View style={{ flex: 1 }}>
          <Text style={{ color: "#111827", fontSize: 18, fontWeight: "600" }}>Restore from Backup</Text>
          <Text style={{ color: "#6B7280", fontSize: 13, marginTop: 2 }}>Import a JSON backup file</Text>
        </View>
      </TouchableOpacity>

      <View style={{ backgroundColor: "#FEF3C7", padding: 16, borderRadius: 8, marginTop: 8 }}>
        <Text style={{ color: "#92400E", fontWeight: "600", marginBottom: 4 }}>Important</Text>
        <Text style={{ color: "#92400E", fontSize: 13, lineHeight: 20 }}>
          Restoring a backup will replace ALL existing data. Make sure to create a backup of your current data first if needed.
        </Text>
      </View>
    </ScrollView>
  );
}
