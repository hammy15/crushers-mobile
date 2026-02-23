import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  value: string;
  label: string;
  sub?: string;
}

export function StatCard({ icon, iconColor = Colors.accent, value, label, sub }: StatCardProps) {
  return (
    <View className="bg-surface rounded-2xl border border-border p-4 min-w-[150px]">
      <Ionicons name={icon} size={20} color={iconColor} />
      <Text className="text-2xl font-black text-foreground mt-2">{value}</Text>
      <Text className="text-sm font-semibold text-foreground mt-0.5">{label}</Text>
      {sub && <Text className="text-xs text-muted">{sub}</Text>}
    </View>
  );
}
