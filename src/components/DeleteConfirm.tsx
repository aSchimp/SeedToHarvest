import React from "react";
import { Alert } from "react-native";

interface DeleteConfirmOptions {
  title?: string;
  message?: string;
  onConfirm: () => void;
}

export function showDeleteConfirm({
  title = "Delete",
  message = "Are you sure you want to delete this? This action cannot be undone.",
  onConfirm,
}: DeleteConfirmOptions) {
  Alert.alert(title, message, [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: onConfirm },
  ]);
}
