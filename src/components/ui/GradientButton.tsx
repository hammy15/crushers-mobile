import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors } from "../../constants/colors";

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  className?: string;
}

export function GradientButton({ title, onPress, className }: GradientButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <LinearGradient
        colors={[Colors.accent, Colors.orange]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        className={`px-8 py-4 rounded-full items-center ${className || ""}`}
      >
        <Text className="text-white font-bold text-base">{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}
