import React from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../../context/AuthContext";
import { Link } from "expo-router";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(3),
});
type FormValues = z.infer<typeof schema>;

// Test creds for reqres: email: "eve.holt@reqres.in", password: "cityslicka"
export default function LoginScreen() {
  const { signIn } = useAuth();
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
      await signIn(values.email, values.password);
    } catch (e: any) {
      Alert.alert("Login failed", "Check email/password and try again.");
    }
  };

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-3xl font-bold mb-8 text-center">Welcome back</Text>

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
          isSubmitting ? "bg-gray-400" : "bg-blue-600"
        }`}
      >
        <Text className="text-white text-center font-semibold">
          {isSubmitting ? "Signing in..." : "Sign In"}
        </Text>
      </TouchableOpacity>

      <Text className="text-gray-500 text-center mt-6">
        New here?{" "}
        <Link href="/(auth)/register" className="text-blue-600">
          Create an account
        </Link>
      </Text>

      <Text className="text-gray-500 text-center mt-6">
        Tip: eve.holt@reqres.in / cityslicka
      </Text>
    </View>
  );
}
