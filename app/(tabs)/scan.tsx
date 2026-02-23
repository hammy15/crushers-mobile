import React from "react";
import { View, Text } from "react-native";

// Placeholder — scan tab press redirects to scanner modal
export default function ScanPlaceholder() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-muted">Redirecting to scanner...</Text>
    </View>
  );
}
