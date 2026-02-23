import React from "react";
import { ScrollView, TouchableOpacity, Text } from "react-native";
import { Colors } from "../../constants/colors";

interface ChipFilterProps {
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
}

export function ChipFilter({ options, selected, onSelect }: ChipFilterProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          onPress={() => onSelect(option)}
          className={`mr-2 px-4 py-2 rounded-full ${
            selected === option ? "bg-accent" : "bg-surface border border-border"
          }`}
        >
          <Text
            className={`text-sm font-medium ${
              selected === option ? "text-white" : "text-muted"
            }`}
          >
            {option}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
