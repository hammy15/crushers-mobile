import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, subtitle, actionLabel, onAction }: SectionHeaderProps) {
  return (
    <View className="flex-row items-center justify-between mb-4">
      <View>
        <Text className="text-base font-bold text-foreground">{title}</Text>
        {subtitle && <Text className="text-xs text-muted mt-0.5">{subtitle}</Text>}
      </View>
      {actionLabel && onAction && (
        <TouchableOpacity onPress={onAction} className="flex-row items-center">
          <Text className="text-xs font-medium text-accent mr-1">{actionLabel}</Text>
          <Ionicons name="chevron-forward" size={12} color={Colors.accent} />
        </TouchableOpacity>
      )}
    </View>
  );
}
