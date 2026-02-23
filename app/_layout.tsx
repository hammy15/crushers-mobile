import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { DemoProvider } from "../src/providers/demo-context";

export default function RootLayout() {
  return (
    <DemoProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="scanner"
          options={{
            presentation: "modal",
            headerShown: true,
            headerTitle: "Scan Bay QR Code",
            headerTintColor: "#FF5722",
          }}
        />
      </Stack>
    </DemoProvider>
  );
}
