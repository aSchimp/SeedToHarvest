import React, { useState } from "react";
import { View, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export function SearchBar({
  onSearch,
  placeholder = "Search crops, cultivars, locations...",
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleChange = (text: string) => {
    setQuery(text);
    onSearch(text);
  };

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F3F4F6",
        borderRadius: 10,
        paddingHorizontal: 12,
        marginHorizontal: 16,
        marginVertical: 8,
        minHeight: 48,
      }}
    >
      <Ionicons name="search" size={20} color="#9CA3AF" />
      <TextInput
        style={{
          flex: 1,
          marginLeft: 8,
          fontSize: 16,
          color: "#111827",
          paddingVertical: 10,
        }}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={query}
        onChangeText={handleChange}
        returnKeyType="search"
        accessibilityLabel="Search"
        clearButtonMode="while-editing"
      />
    </View>
  );
}
