import { Link, Stack } from "expo-router";
import { View, Text } from "react-native";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Not Found" }} />
      <View className="flex-1 items-center justify-center bg-background p-5">
        <Text className="text-xl font-bold">Page not found</Text>
        <Link href="/" className="mt-4 py-2">
          <Text className="text-accent font-medium">Go to Dashboard</Text>
        </Link>
      </View>
    </>
  );
}
