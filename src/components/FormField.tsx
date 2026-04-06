import React from "react";
import { View, Text, TextInput, TextInputProps } from "react-native";

interface FormFieldProps extends TextInputProps {
  label: string;
  error?: string;
}

export function FormField({ label, error, ...props }: FormFieldProps) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{ fontSize: 14, fontWeight: "600", color: "#374151", marginBottom: 4 }}
        accessibilityRole="text"
      >
        {label}
      </Text>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: error ? "#EF4444" : "#D1D5DB",
          borderRadius: 8,
          paddingHorizontal: 12,
          paddingVertical: 10,
          fontSize: 16,
          backgroundColor: "#FFFFFF",
          minHeight: 48,
        }}
        placeholderTextColor="#9CA3AF"
        accessibilityLabel={label}
        {...props}
      />
      {error && (
        <Text style={{ color: "#EF4444", fontSize: 12, marginTop: 4 }}>
          {error}
        </Text>
      )}
    </View>
  );
}
