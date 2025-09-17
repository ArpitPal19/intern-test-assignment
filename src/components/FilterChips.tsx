
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ClassLevel } from "../types";

interface Props {
  selectedLevel: ClassLevel | null;
  onSelect: (level: ClassLevel | null) => void;
}

const levels: ClassLevel[] = ["Beginner", "Intermediate", "Advanced"];

export default function FilterChips({ selectedLevel, onSelect }: Props) {
  return (
    <View style={styles.container}>
      {levels.map((level) => (
        <TouchableOpacity
          key={level}
          style={[
            styles.chip,
            selectedLevel === level && styles.activeChip,
          ]}
          onPress={() => onSelect(selectedLevel === level ? null : level)}
        >
          <Text
            style={[
              styles.chipText,
              selectedLevel === level && styles.activeText,
            ]}
          >
            {level}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", justifyContent: "center", marginVertical: 10 },
  chip: {
    borderWidth: 1,
    borderColor: "#6200EE",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginHorizontal: 5,
  },
  chipText: { color: "#6200EE", fontWeight: "600" },
  activeChip: { backgroundColor: "#6200EE" },
  activeText: { color: "#fff" },
});
