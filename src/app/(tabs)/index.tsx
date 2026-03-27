import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSeasonYear } from "../../hooks/useSeasonYear";
import { useDashboardStats, useGrowingSeasons } from "../../hooks/useDatabase";
import { StatCard } from "../../components/StatCard";
import { SearchBar } from "../../components/SearchBar";
import { searchAll, type SearchResults } from "../../utils/search";

export default function HomeScreen() {
  const router = useRouter();
  const { selectedYear, setSelectedYear } = useSeasonYear();
  const { stats, refresh: refreshStats } = useDashboardStats(selectedYear);
  const { seasons } = useGrowingSeasons();
  const [searchResults, setSearchResults] = useState<SearchResults | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    refreshStats();
    setRefreshing(false);
  }, [refreshStats]);

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }
    setSearchResults(searchAll(query));
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F9FAFB" }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View
        style={{
          backgroundColor: "#2D5016",
          paddingHorizontal: 16,
          paddingBottom: 24,
          paddingTop: 8,
        }}
      >
        <Text style={{ color: "#FFFFFF", fontSize: 28, fontWeight: "700" }}>
          Seed to Harvest
        </Text>
        <Text style={{ color: "#D1FAE5", fontSize: 14, marginTop: 4 }}>
          Crop Records for Organic Farmers
        </Text>

        {/* Season Year Selector */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 16,
            gap: 12,
          }}
        >
          <TouchableOpacity
            onPress={() => {
              const prevYear = seasons.find(
                (s) => s.year === selectedYear - 1
              );
              if (prevYear) setSelectedYear(prevYear.year);
            }}
            style={{ padding: 8, minHeight: 48, minWidth: 48, justifyContent: "center", alignItems: "center" }}
            accessibilityLabel="Previous year"
            accessibilityRole="button"
          >
            <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 22,
              fontWeight: "700",
              minWidth: 60,
              textAlign: "center",
            }}
          >
            {selectedYear}
          </Text>
          <TouchableOpacity
            onPress={() => {
              const nextYear = seasons.find(
                (s) => s.year === selectedYear + 1
              );
              if (nextYear) setSelectedYear(nextYear.year);
            }}
            style={{ padding: 8, minHeight: 48, minWidth: 48, justifyContent: "center", alignItems: "center" }}
            accessibilityLabel="Next year"
            accessibilityRole="button"
          >
            <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <SearchBar onSearch={handleSearch} />

      {/* Search Results */}
      {searchResults && (
        <View style={{ padding: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 8 }}>
            Search Results
          </Text>
          {searchResults.crops.length === 0 &&
            searchResults.plantingRecords.length === 0 &&
            searchResults.fields.length === 0 && (
              <Text style={{ color: "#9CA3AF" }}>No results found.</Text>
            )}
          {searchResults.crops.map((crop) => (
            <TouchableOpacity
              key={crop.id}
              onPress={() =>
                router.push(
                  `/crop/${crop.id}?cropName=${encodeURIComponent(crop.cropName)}&cropType=${crop.cropType}`
                )
              }
              style={{
                backgroundColor: "#FFFFFF",
                padding: 12,
                borderRadius: 8,
                marginBottom: 8,
                minHeight: 48,
                justifyContent: "center",
              }}
              accessibilityRole="button"
            >
              <Text style={{ fontWeight: "600" }}>{crop.cropName}</Text>
              <Text style={{ color: "#6B7280", fontSize: 12 }}>Crop</Text>
            </TouchableOpacity>
          ))}
          {searchResults.plantingRecords.map((pr) => (
            <TouchableOpacity
              key={pr.id}
              onPress={() => router.push(`/planting/${pr.plantingRecordId}`)}
              style={{
                backgroundColor: "#FFFFFF",
                padding: 12,
                borderRadius: 8,
                marginBottom: 8,
                minHeight: 48,
                justifyContent: "center",
              }}
              accessibilityRole="button"
            >
              <Text style={{ fontWeight: "600" }}>
                {pr.cropName} - {pr.cultivarName || "No cultivar"}
              </Text>
              <Text style={{ color: "#6B7280", fontSize: 12 }}>
                Planting Record
              </Text>
            </TouchableOpacity>
          ))}
          {searchResults.fields.map((field) => (
            <TouchableOpacity
              key={field.id}
              onPress={() =>
                router.push(
                  `/field/${field.id}?fieldName=${encodeURIComponent(field.fieldName ?? "")}`
                )
              }
              style={{
                backgroundColor: "#FFFFFF",
                padding: 12,
                borderRadius: 8,
                marginBottom: 8,
                minHeight: 48,
                justifyContent: "center",
              }}
              accessibilityRole="button"
            >
              <Text style={{ fontWeight: "600" }}>{field.fieldName}</Text>
              <Text style={{ color: "#6B7280", fontSize: 12 }}>Field</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Dashboard Stats */}
      {!searchResults && (
        <View style={{ padding: 16 }}>
          <Text
            style={{ fontSize: 18, fontWeight: "600", marginBottom: 12 }}
          >
            {selectedYear} Season Overview
          </Text>
          <View style={{ flexDirection: "row", gap: 12, marginBottom: 24 }}>
            <StatCard
              icon="leaf"
              label="Active Plantings"
              value={stats.totalPlantings}
              color="#2D5016"
            />
            <StatCard
              icon="basket"
              label="Harvests"
              value={stats.totalHarvests}
              color="#B45309"
            />
          </View>
          <View style={{ flexDirection: "row", gap: 12, marginBottom: 24 }}>
            <StatCard
              icon="cash"
              label="Revenue"
              value={`$${stats.totalRevenue.toFixed(2)}`}
              color="#047857"
            />
          </View>

          {/* Quick Actions */}
          <Text
            style={{ fontSize: 18, fontWeight: "600", marginBottom: 12 }}
          >
            Quick Actions
          </Text>
          {[
            {
              icon: "leaf" as const,
              label: "Crop Records",
              route: "/(tabs)/crops" as const,
            },
            {
              icon: "grid" as const,
              label: "Field Records",
              route: "/(tabs)/fields" as const,
            },
            {
              icon: "business" as const,
              label: "Farm Information",
              route: "/farm-info" as const,
            },
            {
              icon: "document-text" as const,
              label: "Reports",
              route: "/(tabs)/reports" as const,
            },
            {
              icon: "settings" as const,
              label: "Settings",
              route: "/(tabs)/settings" as const,
            },
          ].map((item) => (
            <TouchableOpacity
              key={item.label}
              onPress={() => router.push(item.route)}
              style={{
                backgroundColor: "#FFFFFF",
                padding: 16,
                borderRadius: 12,
                marginBottom: 8,
                flexDirection: "row",
                alignItems: "center",
                minHeight: 56,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 2,
                elevation: 1,
              }}
              accessibilityRole="button"
              accessibilityLabel={item.label}
            >
              <Ionicons
                name={item.icon}
                size={24}
                color="#2D5016"
                style={{ marginRight: 16 }}
              />
              <Text style={{ fontSize: 16, fontWeight: "500", flex: 1 }}>
                {item.label}
              </Text>
              <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
