import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Search } from "lucide-react-native";
import { Tag } from "@/types/task";

export default function HomeScreen() {
  const [filterTag, setFilterTag] = useState("All");

  const filterButtons: (Tag | "All")[] = [
    "All",
    "Meeting",
    "Review",
    "Marketing",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Today</Text>
          <Text style={styles.headerDate}>
            {new Date().toLocaleDateString("en-US", {
              day: "2-digit",
              month: "short",
              year: "numeric",
              weekday: "long",
            })}
          </Text>
        </View>
        <LinearGradient
          colors={["#64B5F6", "#1E88E5"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.searchContainer}
        >
          <Search size={24} color="#fff" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            cursorColor="white"
            placeholderTextColor="#FFFFFF"
          />
        </LinearGradient>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
        >
          {filterButtons.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                filterTag === filter && styles.filterButtonActive
              ]}
              onPress={() => setFilterTag(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  filterTag === filter && styles.filterTextActive
                ]}
              >{filter === "All" ? "All" : filter}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "fff",
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    marginTop: 16,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 36,
    fontWeight: "700",
    color: "#2D2D2D"
  },
  headerDate: {
    fontSize: 14,
    color: "#C1C6CB",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    paddingHorizontal: 16,
    marginBottom: 30,
    height: 48,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
    })
  },
  searchIcon: {
    marginRight: 8,
    textAlign: "center"
  },
  searchInput: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "200",
    marginLeft: 12,
    textAlign: "center",
  },
  filterContainer: {
    marginBottom: 30,
    flexGrow: 0,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    width: 110,
    height: 40,
  },
  filterButtonActive: {
    backgroundColor: "#B8D4FF",
  },
  filterText: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  filterTextActive: {
    color: "#3C76DD",
  },




})
