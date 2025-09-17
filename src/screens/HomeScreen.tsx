
// import React from "react";
// import { View, Text, StyleSheet } from "react-native";

// export default function HomeScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.text}>Home Screen (Browse Classes)</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center" },
//   text: { fontSize: 18 },
// });


// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   ActivityIndicator,
// } from "react-native";
// import { mockClasses } from "../data/mockClasses";
// import { ClassItem } from "../types";
// import ClassCard from "../components/ClassCard";

// export default function HomeScreen() {
//   const [loading, setLoading] = useState(true);
//   const [classes, setClasses] = useState<ClassItem[]>([]);

//   useEffect(() => {
//     // Simulate loading delay
//     const timer = setTimeout(() => {
//       setClasses(mockClasses);
//       setLoading(false);
//     }, 1500);

//     return () => clearTimeout(timer);
//   }, []);

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" color="#6200EE" />
//         <Text style={styles.loadingText}>Loading classes...</Text>
//       </View>
//     );
//   }

//   return (
//     <FlatList
//       data={classes}
//       keyExtractor={(item) => item.id}
//       renderItem={({ item }) => <ClassCard classItem={item} />}
//       contentContainerStyle={classes.length === 0 && styles.center}
//       ListEmptyComponent={
//         <Text style={styles.emptyText}>No classes available</Text>
//       }
//     />
//   );
// }

// const styles = StyleSheet.create({
//   center: { flex: 1, justifyContent: "center", alignItems: "center" },
//   loadingText: { marginTop: 10, fontSize: 16 },
//   emptyText: { fontSize: 16, color: "gray" },
// });


// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   ActivityIndicator,
// } from "react-native";
// import { mockClasses } from "../data/mockClasses";
// import { ClassItem, ClassLevel } from "../types";
// import ClassCard from "../components/ClassCard";
// import FilterChips from "../components/FilterChips";

// export default function HomeScreen() {
//   const [loading, setLoading] = useState(true);
//   const [classes, setClasses] = useState<ClassItem[]>([]);
//   const [levelFilter, setLevelFilter] = useState<ClassLevel | null>(null);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setClasses(mockClasses);
//       setLoading(false);
//     }, 1500);
//     return () => clearTimeout(timer);
//   }, []);

//   const filteredClasses = classes.filter((c) =>
//     levelFilter ? c.level === levelFilter : true
//   );

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" color="#6200EE" />
//         <Text style={styles.loadingText}>Loading classes...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={{ flex: 1 }}>
//       <FilterChips selectedLevel={levelFilter} onSelect={setLevelFilter} />

//       <FlatList
//         data={filteredClasses}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => <ClassCard classItem={item} />}
//         contentContainerStyle={
//           filteredClasses.length === 0 ? styles.center : undefined
//         }
//         ListEmptyComponent={
//           <Text style={styles.emptyText}>No classes match this filter</Text>
//         }
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   center: { flex: 1, justifyContent: "center", alignItems: "center" },
//   loadingText: { marginTop: 10, fontSize: 16 },
//   emptyText: { fontSize: 16, color: "gray" },
// });


import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { mockClasses } from "../data/mockClasses";
import { ClassItem, ClassLevel } from "../types";
import ClassCard from "../components/ClassCard";
import FilterChips from "../components/FilterChips";
import InstructorDropdown from "../components/InstructorDropdown";

export default function HomeScreen() {
  const [loading, setLoading] = useState(true);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [levelFilter, setLevelFilter] = useState<ClassLevel | null>(null);
  const [instructorFilter, setInstructorFilter] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setClasses(mockClasses);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Get unique instructor names
  const instructors = Array.from(new Set(classes.map((c) => c.instructor)));

  const filteredClasses = classes.filter((c) => {
    const matchesLevel = levelFilter ? c.level === levelFilter : true;
    const matchesInstructor = instructorFilter ? c.instructor === instructorFilter : true;
    return matchesLevel && matchesInstructor;
  });

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6200EE" />
        <Text style={styles.loadingText}>Loading classes...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <FilterChips selectedLevel={levelFilter} onSelect={setLevelFilter} />
      <InstructorDropdown
        instructors={instructors}
        selectedInstructor={instructorFilter}
        onSelect={setInstructorFilter}
      />

      <FlatList
        data={filteredClasses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ClassCard classItem={item} />}
        contentContainerStyle={
          filteredClasses.length === 0 ? styles.center : undefined
        }
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.emptyText}>No classes match filters</Text>
            <Text
              style={styles.clearText}
              onPress={() => {
                setLevelFilter(null);
                setInstructorFilter(null);
              }}
            >
              Clear Filters
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, fontSize: 16 },
  emptyText: { fontSize: 16, color: "gray" },
  clearText: {
    marginTop: 8,
    fontSize: 16,
    color: "#6200EE",
    fontWeight: "bold",
  },
});
