import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { fetchTasks } from "../../api/tasks";
import type { Task } from "../../types";

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchTasks(25);
        setTasks(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const toggleLocal = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold mb-4 text-center">Tasks</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between bg-white p-4 rounded-lg mb-2 shadow-sm">
            <TouchableOpacity
              onPress={() => toggleLocal(item.id)}
              className="flex-row items-center"
            >
              <View
                className={`w-5 h-5 mr-3 rounded-md border-2 ${
                  item.completed
                    ? "bg-blue-600 border-blue-600"
                    : "border-gray-300"
                }`}
              />
              <Text
                className={`${
                  item.completed
                    ? "line-through text-gray-400"
                    : "text-gray-900"
                }`}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
            {/* In a real API: add Edit/Delete -> send axios PUT/DELETE */}
          </View>
        )}
        ListEmptyComponent={
          <Text className="text-center text-gray-500 mt-10">
            No tasks found
          </Text>
        }
      />
    </View>
  );
}
