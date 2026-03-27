import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAmountUnits } from "../hooks/useDatabase";

interface UnitPickerProps {
  value: string;
  onChange: (unit: string) => void;
  label?: string;
}

export function UnitPicker({
  value,
  onChange,
  label = "Unit",
}: UnitPickerProps) {
  const [visible, setVisible] = useState(false);
  const { units } = useAmountUnits();

  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{ fontSize: 14, fontWeight: "600", color: "#374151", marginBottom: 4 }}
      >
        {label}
      </Text>
      <TouchableOpacity
        onPress={() => setVisible(true)}
        style={{
          borderWidth: 1,
          borderColor: "#D1D5DB",
          borderRadius: 8,
          paddingHorizontal: 12,
          paddingVertical: 10,
          backgroundColor: "#FFFFFF",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          minHeight: 48,
        }}
        accessibilityLabel={`${label}: ${value || "Select"}`}
        accessibilityRole="button"
      >
        <Text style={{ fontSize: 16, color: value ? "#111827" : "#9CA3AF" }}>
          {value || "Select unit..."}
        </Text>
        <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
      </TouchableOpacity>

      <Modal visible={visible} animationType="slide" transparent>
        <SafeAreaView
          style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <View
            style={{
              flex: 1,
              marginTop: "auto",
              maxHeight: "50%",
              backgroundColor: "#FFFFFF",
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                padding: 16,
                borderBottomWidth: 1,
                borderBottomColor: "#E5E7EB",
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "600" }}>
                Select Unit
              </Text>
              <TouchableOpacity
                onPress={() => setVisible(false)}
                accessibilityLabel="Close"
                accessibilityRole="button"
              >
                <Ionicons name="close" size={24} color="#6B7280" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={units}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    onChange(item.unitName);
                    setVisible(false);
                  }}
                  style={{
                    padding: 16,
                    borderBottomWidth: 1,
                    borderBottomColor: "#F3F4F6",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    minHeight: 48,
                    alignItems: "center",
                  }}
                  accessibilityLabel={`${item.unitName} (${item.unitNamePlural})`}
                  accessibilityRole="button"
                >
                  <Text style={{ fontSize: 16 }}>
                    {item.unitName} ({item.unitNamePlural})
                  </Text>
                  {value === item.unitName && (
                    <Ionicons name="checkmark" size={20} color="#2D5016" />
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}
