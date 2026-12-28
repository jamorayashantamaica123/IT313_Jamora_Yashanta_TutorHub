
import React from "react";
import {
  Pressable,
  Text,
  StyleSheet,
} from "react-native";

type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterChip({
  label,
  selected,
  onPress,
}: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        selected && styles.selectedChip,
      ]}
    >
      <Text
        style={[
          styles.label,
          selected && styles.selectedLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#F1F4EF",
    borderWidth: 1,
    borderColor: "#DCE5D8",
    marginRight: 8,
  },
  selectedChip: {
    backgroundColor: "#789477",
    borderColor: "#789477",
  },
  label: {
    color: "#526B52",
    fontSize: 13,
    fontWeight: "600",
  },
  selectedLabel: {
    color: "#FFFFFF",
  },
});
