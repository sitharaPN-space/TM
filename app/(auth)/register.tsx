import React from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { Link } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../../context/AuthContext";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(3),
});
type FormValues = z.infer<typeof schema>;

// Sample that works on reqres register: eve.holt@reqres.in / pistol
export default function RegisterScreen() {
  const { signUp } = useAuth();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      await signUp(values.email, values.password);
      // AuthGate will redirect to (tabs)/tasks after token is set
    } catch (e: any) {
      Alert.alert(
        "Registration failed",
        "Try the sample creds or check your input."
      );
    }
  };

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-3xl font-bold mb-8 text-center">
        Create account
      </Text>

      <Text className="mb-1">Email</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { value, onChange } }) => (
          <TextInput
            autoCapitalize="none"
            keyboardType="email-address"
            value={value}
            onChangeText={onChange}
            placeholder="you@example.com"
            className="border border-gray-300 rounded-lg px-3 py-2 mb-2"
          />
        )}
      />
      {errors.email && (
        <Text className="text-red-500 mb-3">{errors.email.message}</Text>
      )}

      <Text className="mb-1">Password</Text>
      <Controller
        control={control}
        name="password"
        render={({ field: { value, onChange } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="••••••••"
            secureTextEntry
            className="border border-gray-300 rounded-lg px-3 py-2 mb-2"
          />
        )}
      />
      {errors.password && (
        <Text className="text-red-500 mb-3">{errors.password.message}</Text>
      )}

      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
        className={`mt-2 rounded-lg px-4 py-3 ${
          isSubmitting ? "bg-gray-400" : "bg-green-600"
        }`}
      >
        <Text className="text-white text-center font-semibold">
          {isSubmitting ? "Creating..." : "Create account"}
        </Text>
      </TouchableOpacity>

      <Text className="text-gray-500 text-center mt-6">
        Have an account?{" "}
        <Link href="/(auth)/login" className="text-blue-600">
          Sign in
        </Link>
      </Text>

      <Text className="text-gray-400 text-center mt-4 text-xs">
        Tip: try eve.holt@reqres.in / pistol
      </Text>
    </View>
  );
}
