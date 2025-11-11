import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Platform, Pressable } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { PlusCircle, Search } from "lucide-react-native";
import { MaterialIcons } from "@expo/vector-icons"
import { Tag, Task } from "@/types/task";
import TaskCard from "@/components/task-card";

export default function HomeScreen() {
  const [filterTag, setFilterTag] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);

  const filterButtons: (Tag | "All")[] = [
    "All",
    "Meeting",
    "Review",
    "Marketing",
  ];


  const tasks: Task[] = [
    {
      id: "1",
      title: "Project daily stand-up",
      description: "At the conference center",
      tag: "Meeting",
      priority: "None",
      time: "9:00 am",
      date: "18 Jun 2019, Tuesday",
    },
    {
      id: "2",
      title: "Internal new UI style",
      description: "Remember to bring presents",
      tag: "Design project",
      priority: "Medium",
      time: "11:00 am",
      date: "18 Jun 2019, Tuesday",
    },
    {
      id: "3",
      title: "Weekly Review",
      description: "Wanda Square E5",
      tag: "Review",
      priority: "High",
      time: "3:00 pm",
      date: "18 Jun 2019, Tuesday",
    },
    {
      id: "4",
      title: "Interview",
      description: "Remember to bring laptop",
      tag: "Meeting",
      priority: "Low",
      time: "4:00 pm",
      date: "18 Jun 2019, Tuesday",
    },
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
          colors={["#64B5F6", "#236EFF"]}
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
        <ScrollView
          style={styles.taskList}
          showsVerticalScrollIndicator={false}
        >
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </ScrollView>
      </View>
      <Pressable style={styles.addButton} onPress={() => setShowAddModal(true)}>
        <MaterialIcons name="add-circle" size={38} color="#fff" />
        <Text style={styles.addButtonText}>Add new task</Text>
      </Pressable>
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
    marginTop: 50,
    marginBottom: 30,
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
    height: 44,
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
  taskList: {
    flex: 1,
  },
  addButton: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#236EFF",
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    // borderRadius: 34,
    paddingVertical: 24,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  addButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "500",
  },
})
