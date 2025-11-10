import React from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Search } from "lucide-react-native";

export default function HomeScreen() {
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
    marginBottom: 10,
    height: 48,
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



})
