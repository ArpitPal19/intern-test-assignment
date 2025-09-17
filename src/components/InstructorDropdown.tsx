
import React from "react";
import RNPickerSelect from "react-native-picker-select";
import { View, StyleSheet } from "react-native";

interface Props {
  instructors: string[];
  selectedInstructor: string | null;
  onSelect: (instructor: string | null) => void;
}

export default function InstructorDropdown({
  instructors,
  selectedInstructor,
  onSelect,
}: Props) {
  return (
    <View style={styles.container}>
      <RNPickerSelect
        placeholder={{ label: "Select Instructor", value: null }}
        onValueChange={(value) => onSelect(value)}
        value={selectedInstructor}
        items={instructors.map((name) => ({
          label: name,
          value: name,
        }))}
        style={{
          inputIOS: styles.input,
          inputAndroid: styles.input,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#6200EE",
    borderRadius: 8,
  },
  input: {
    padding: 10,
    fontSize: 16,
    color: "#000",
  },
});
