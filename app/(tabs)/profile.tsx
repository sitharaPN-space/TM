import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function ProfileScreen() {
  const { token, signOut } = useAuth();

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-4">Profile</Text>
      <Text className="text-gray-600 mb-6">You are logged in.</Text>

      <Text className="text-xs text-gray-400 mb-6">
        Token (demo): {token?.slice(0, 12)}…
      </Text>

      <TouchableOpacity
        onPress={signOut}
        className="bg-red-600 rounded-lg px-4 py-3"
      >
        <Text className="text-white text-center font-semibold">Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}
