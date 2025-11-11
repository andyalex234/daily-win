import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { Task } from "@/types/task";
import { TAG_COLORS } from "@/constants/tasks";

export default function TaskCard({ task }: { task: Task }) {
  return (
    <View style={styles.taskCard}>
      <View
        style={[
          styles.taskIndicator,
          { backgroundColor: TAG_COLORS[task.tag] },
        ]}
      />
      <View style={styles.taskContent}>
        <Text style={styles.taskTitle}>{task.title}</Text>
        {task.description && (
          <Text style={styles.taskDescription}>{task.description}</Text>
        )}
      </View>
      <Text style={styles.taskTime}>{task.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  taskCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 30,
    marginBottom: 30,
    flexDirection: "row",
    alignItems: "baseline",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 1, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  taskIndicator: {
    width: 10,
    height: 10,
    borderRadius: 10,
    marginRight: 12,
    opacity: 0.5,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  taskDescription: {
    fontSize: 14,
    fontWeight: "thin",
    color: "#C1C6CB",
  },
  taskTime: {
    fontSize: 14,
    fontWeight: "thin",
    color: "#C1C6CB",
  },
})
