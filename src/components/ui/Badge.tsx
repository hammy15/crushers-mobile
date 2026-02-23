import React from "react";
import { View, Text } from "react-native";

interface BadgeProps {
  value: string | number;
  variant?: "accent" | "success" | "warning" | "danger" | "muted";
  size?: "sm" | "md";
}

const variantClasses = {
  accent: "bg-accent/10 text-accent",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
  muted: "bg-slate-100 text-muted",
};

export function Badge({ value, variant = "accent", size = "sm" }: BadgeProps) {
  return (
    <View className={`rounded-full ${size === "sm" ? "px-2 py-0.5" : "px-3 py-1"} ${variantClasses[variant]}`}>
      <Text className={`font-semibold ${size === "sm" ? "text-[10px]" : "text-xs"}`}>
        {value}
      </Text>
    </View>
  );
}
