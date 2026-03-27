import React from "react";
import { View, Text, Image, TouchableOpacity, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

interface PhotoPickerProps {
  photoUri: string | null | undefined;
  onPhotoSelected: (uri: string | null) => void;
}

export function PhotoPicker({ photoUri, onPhotoSelected }: PhotoPickerProps) {
  const pickImage = async () => {
    Alert.alert("Add Photo", "Choose a source", [
      {
        text: "Camera",
        onPress: async () => {
          const permission = await ImagePicker.requestCameraPermissionsAsync();
          if (!permission.granted) {
            Alert.alert("Permission needed", "Camera access is required to take photos.");
            return;
          }
          const result = await ImagePicker.launchCameraAsync({
            quality: 0.8,
            allowsEditing: true,
          });
          if (!result.canceled && result.assets[0]) {
            onPhotoSelected(result.assets[0].uri);
          }
        },
      },
      {
        text: "Photo Library",
        onPress: async () => {
          const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (!permission.granted) {
            Alert.alert("Permission needed", "Photo library access is required.");
            return;
          }
          const result = await ImagePicker.launchImageLibraryAsync({
            quality: 0.8,
            allowsEditing: true,
          });
          if (!result.canceled && result.assets[0]) {
            onPhotoSelected(result.assets[0].uri);
          }
        },
      },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{ fontSize: 14, fontWeight: "600", color: "#374151", marginBottom: 4 }}
      >
        Photo
      </Text>
      {photoUri ? (
        <View>
          <Image
            source={{ uri: photoUri }}
            style={{ width: "100%", height: 200, borderRadius: 8 }}
            resizeMode="cover"
            accessibilityLabel="Attached photo"
          />
          <View style={{ flexDirection: "row", marginTop: 8, gap: 8 }}>
            <TouchableOpacity
              onPress={pickImage}
              style={{
                flex: 1,
                backgroundColor: "#F3F4F6",
                borderRadius: 8,
                padding: 10,
                alignItems: "center",
                minHeight: 48,
                justifyContent: "center",
              }}
              accessibilityLabel="Change photo"
              accessibilityRole="button"
            >
              <Text style={{ color: "#374151" }}>Change</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onPhotoSelected(null)}
              style={{
                flex: 1,
                backgroundColor: "#FEE2E2",
                borderRadius: 8,
                padding: 10,
                alignItems: "center",
                minHeight: 48,
                justifyContent: "center",
              }}
              accessibilityLabel="Remove photo"
              accessibilityRole="button"
            >
              <Text style={{ color: "#EF4444" }}>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <TouchableOpacity
          onPress={pickImage}
          style={{
            borderWidth: 2,
            borderColor: "#D1D5DB",
            borderStyle: "dashed",
            borderRadius: 8,
            padding: 24,
            alignItems: "center",
            minHeight: 48,
            justifyContent: "center",
          }}
          accessibilityLabel="Add photo"
          accessibilityRole="button"
        >
          <Ionicons name="camera-outline" size={32} color="#9CA3AF" />
          <Text style={{ color: "#9CA3AF", marginTop: 8 }}>Add Photo</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
