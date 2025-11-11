import TaskCard from "@/components/task-card";
import { PRIORITY_LABELS, TAG_COLORS } from "@/constants/tasks";
import { taskFromBackend } from "@/lib/api/converters";
import { createTask, getTasks } from "@/lib/api/tasks";
import { Priority, Tag, Task } from "@/types/task";
import { MaterialIcons } from "@expo/vector-icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Search } from "lucide-react-native";
import React, { useMemo, useState } from "react";
import { ActivityIndicator, Animated, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const queryClient = useQueryClient();
  const [filterTag, setFilterTag] = useState<Tag | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [slideAnim] = useState(new Animated.Value(1000));
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    tag: "Meeting" as Tag,
    priority: "None" as Priority,
    time: new Date().toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }),
    date: new Date().toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      weekday: "long",
    }),
  });
  const filterButtons: (Tag | "All")[] = [
    "All",
    "Meeting",
    "Review",
    "Marketing",
    "Design project",
  ];

  const todayDate = useMemo(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }, []);


  const { data: tasksData, isLoading, error } = useQuery({
    queryKey: ["tasks", { search: searchQuery, tag: filterTag, date: todayDate }],
    queryFn: () =>
      getTasks({
        search: searchQuery || undefined,
        tag: filterTag !== "All" ? filterTag : undefined,
        date: todayDate,
        limit: 100, 
      }),
  });

  const createTaskMutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      closeModal();
    },
    onError: (error) => {
      console.error("Failed to create task:", error);
    },
  });

  const handleSave = () => {
    if (!newTask.title.trim()) {
      return;
    }
    createTaskMutation.mutate(newTask);
  };

  const openModal = () => {
    setModalVisible(true);
    Animated.spring(slideAnim, {
      toValue: 0,
      useNativeDriver: true,
      tension: 50,
      friction: 8,
    }).start();
  };

  const closeModal = () => {
    Animated.timing(slideAnim, {
      toValue: 1000,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setModalVisible(false);
      setNewTask({
        title: "",
        description: "",
        tag: "Meeting",
        priority: "None",
        time: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }),
        date: new Date().toLocaleDateString("en-US", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          weekday: "long",
        }),
      });
    });
  };

  const tasks: Task[] = useMemo(() => {
    if (!tasksData?.tasks) return [];
    return tasksData.tasks.map(taskFromBackend);
  }, [tasksData]);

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
            value={searchQuery}
            onChangeText={setSearchQuery}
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
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#236EFF" />
            </View>
          ) : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>
                Failed to load tasks. Please check your connection.
              </Text>
            </View>
          ) : tasks.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No tasks found</Text>
            </View>
          ) : (
            tasks.map((task) => <TaskCard key={task.id} task={task} />)
          )}
        </ScrollView>
        <Pressable style={styles.addButton} onPress={openModal}>
          <MaterialIcons name="add-circle" size={38} color="#fff" />
          <Text style={styles.addButtonText}>Add new task</Text>
        </Pressable>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="none"
        onRequestClose={closeModal}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={closeModal}
        >
          <Animated.View
            style={[
              styles.modalContent,
              {
                transform: [{ translateY: slideAnim }],
              }
            ]}
          >
            <TouchableOpacity activeOpacity={1}>
              <View style={styles.modalHandle} />
              <TextInput
                placeholder="What do you need to do?"
                placeholderTextColor="rgba(255, 255, 255, 0.3)"
                cursorColor="white"
                style={styles.inputTitle}
                multiline
                value={newTask.title}
                onChangeText={(text) => setNewTask({ ...newTask, title: text })}
              />
              <View style={styles.divider} />
              <TextInput
                placeholder="Write here more details.."
                placeholderTextColor="rgba(255, 255, 255, 0.3)"
                cursorColor="white"
                style={styles.inputDetails}
                multiline
                value={newTask.description}
                onChangeText={(text) => setNewTask({ ...newTask, description: text })}
              />
              <View style={styles.divider} />

              <View style={styles.tagContainer}>
                {(["Meeting", "Review", "Marketing", "Design project"] as Tag[]).map(
                  (tag) => (
                    <TouchableOpacity
                      key={tag}
                      style={[
                        styles.tagButton,
                        { backgroundColor: TAG_COLORS[tag], },
                        newTask.tag === tag && {
                          borderColor: "rgba(255, 255, 255, 0.7)",
                          borderWidth: 1.5,
                        },
                      ]}
                      onPress={() => setNewTask({ ...newTask, tag })}
                    >
                      <Text
                        style={[
                          styles.tagText,
                          newTask.tag === tag && styles.tagTextActive,
                        ]}
                      >
                        {tag}
                      </Text>
                    </TouchableOpacity>
                  )
                )}
              </View>

              <View style={styles.divider} />

              <View style={styles.prioritySection}>
                <Text style={styles.priorityTitle}>Priority</Text>
                <View style={styles.priorityContainer}>
                  {(["High", "Medium", "Low", "None"] as Priority[]).map(
                    (priority) => (
                      <TouchableOpacity
                        key={priority}
                        style={styles.priorityButton}
                        onPress={() => setNewTask({ ...newTask, priority })}
                      >
                        <View
                          style={[
                            styles.priorityRadio,
                            newTask.priority === priority &&
                            styles.priorityRadioActive,
                          ]}
                        >
                          {newTask.priority === priority && (
                            <View style={styles.priorityRadioInner} />
                          )}
                        </View>
                        <Text style={styles.priorityLabel}>
                          {PRIORITY_LABELS[priority]}
                        </Text>
                      </TouchableOpacity>
                    )
                  )}
                </View>
              </View>
              <View style={styles.divider} />

              <TouchableOpacity
                style={[
                  styles.saveButton,
                  createTaskMutation.isPending && styles.saveButtonDisabled,
                ]}
                onPress={handleSave}
                disabled={createTaskMutation.isPending}
              >
                {createTaskMutation.isPending ? (
                  <ActivityIndicator size="small" color="#000" />
                ) : (
                  <Text style={styles.saveButtonText}>Save</Text>
                )}
              </TouchableOpacity>
            </TouchableOpacity>

          </Animated.View>
        </TouchableOpacity>

      </Modal>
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
  modalOverlay: {
    flex: 1,
    // backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#236EFF",
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingVertical: 20,
    minHeight: "75%",
  },
  modalHandle: {
    width: 30,
    height: 4,
    backgroundColor: "white",
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 24,
  },
  inputTitle: {
    color: "white",
    fontSize: 28,
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  inputDetails: {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: 18,
    paddingTop: 12,
    paddingHorizontal: 24,
    paddingBottom: 50,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  tagContainer: {
    paddingHorizontal: 24,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 24,
    paddingBottom: 24,
    paddingTop: 34,
  },
  tagButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  tagText: {
    fontSize: 14,
    fontWeight: "600",
    color: "00000",
  },
  tagTextActive: {
    color: "#1a1a1a",
  },
  prioritySection: {
    paddingHorizontal: 24,
    paddingVertical: 34
  },
  priorityTitle: {
    fontSize: 16,
    fontWeight: "400",
    color: "#fff",
    marginBottom: 12,
  },
  priorityContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  priorityButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  priorityRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#fff",
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  priorityRadioActive: {
    borderColor: "#fff",
  },
  priorityRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  priorityLabel: {
    fontSize: 14,
    color: "#fff",
  },
  saveButton: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingVertical: 16,
    marginRight: 24,
    marginTop: 24,
    width: 100,
    alignSelf: "flex-end",
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#000",
    textAlign: "center"
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 16,
    color: "#FF8989",
    textAlign: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#C1C6CB",
    textAlign: "center",
  },
})
