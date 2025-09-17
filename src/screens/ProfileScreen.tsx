
// import React from "react";
// import { View, Text, StyleSheet } from "react-native";

// export default function ProfileScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.text}>Profile Screen (User Info)</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center" },
//   text: { fontSize: 18 },
// });


// import React, { useState } from "react";
// import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput } from "react-native";
// import { mockUser } from "../data/mockUser";

// export default function ProfileScreen() {
//   const [user, setUser] = useState(mockUser);
//   const [editing, setEditing] = useState(false);
//   const [newName, setNewName] = useState(user.name);

//   const saveName = () => {
//     setUser({ ...user, name: newName });
//     setEditing(false);
//   };

//   return (
//     <View style={styles.container}>
//       {/* Avatar Placeholder */}
//       <View style={styles.avatar}>
//         <Text style={styles.avatarText}>
//           {user.name.charAt(0).toUpperCase()}
//         </Text>
//       </View>

//       {/* Editable Name */}
//       {editing ? (
//         <View style={styles.editRow}>
//           <TextInput
//             style={styles.input}
//             value={newName}
//             onChangeText={setNewName}
//           />
//           <TouchableOpacity style={styles.saveBtn} onPress={saveName}>
//             <Text style={styles.saveText}>Save</Text>
//           </TouchableOpacity>
//         </View>
//       ) : (
//         <View style={styles.row}>
//           <Text style={styles.name}>{user.name}</Text>
//           <TouchableOpacity onPress={() => setEditing(true)}>
//             <Text style={styles.editBtn}>✏️ Edit</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {/* Other Details */}
//       <Text style={styles.detail}>📱 {user.mobile}</Text>
//       <Text style={styles.detail}>💳 Credits: {user.credits}</Text>
//       <Text style={styles.detail}>🏙️ City: {user.city}</Text>
//       <Text style={styles.detail}>📅 Joined: {user.joinedDate}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: "center", padding: 20, marginTop: 40 },
//   avatar: {
//     width: 100,
//     height: 100,
//     borderRadius: 50,
//     backgroundColor: "#6200EE",
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   avatarText: { color: "#fff", fontSize: 40, fontWeight: "bold" },
//   row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
//   name: { fontSize: 22, fontWeight: "bold", marginRight: 10 },
//   editBtn: { color: "#6200EE", fontSize: 16 },
//   detail: { fontSize: 16, marginTop: 5 },
//   editRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 6,
//     borderRadius: 6,
//     fontSize: 16,
//     minWidth: 150,
//   },
//   saveBtn: {
//     backgroundColor: "#6200EE",
//     marginLeft: 10,
//     paddingVertical: 6,
//     paddingHorizontal: 12,
//     borderRadius: 6,
//   },
//   saveText: { color: "#fff", fontWeight: "bold" },
// });


import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { mockUser } from "../data/mockUser";
import { UserProfile } from "../types";

const STORAGE_KEY = "userProfile";

export default function ProfileScreen() {
  const [user, setUser] = useState<UserProfile>(mockUser);
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(user.name);

  // Load from storage
  useEffect(() => {
    const loadUser = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setUser(JSON.parse(stored));
          setNewName(JSON.parse(stored).name);
        }
      } catch (e) {
        console.log("Failed to load user", e);
      }
    };
    loadUser();
  }, []);

  // Save updated user
  const saveName = async () => {
    const updated = { ...user, name: newName };
    setUser(updated);
    setEditing(false);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.log("Failed to save user", e);
    }
  };

  return (
    <View style={styles.container}>
      {/* Avatar */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {user.name.charAt(0).toUpperCase()}
        </Text>
      </View>

      {/* Editable Name */}
      {editing ? (
        <View style={styles.editRow}>
          <TextInput
            style={styles.input}
            value={newName}
            onChangeText={setNewName}
          />
          <TouchableOpacity style={styles.saveBtn} onPress={saveName}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.row}>
          <Text style={styles.name}>{user.name}</Text>
          <TouchableOpacity onPress={() => setEditing(true)}>
            <Text style={styles.editBtn}>✏️ Edit</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Other Details */}
      <Text style={styles.detail}>📱 {user.mobile}</Text>
      <Text style={styles.detail}>💳 Credits: {user.credits}</Text>
      <Text style={styles.detail}>🏙️ City: {user.city}</Text>
      <Text style={styles.detail}>📅 Joined: {user.joinedDate}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20, marginTop: 40 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#6200EE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  avatarText: { color: "#fff", fontSize: 40, fontWeight: "bold" },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  name: { fontSize: 22, fontWeight: "bold", marginRight: 10 },
  editBtn: { color: "#6200EE", fontSize: 16 },
  detail: { fontSize: 16, marginTop: 5 },
  editRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 6,
    borderRadius: 6,
    fontSize: 16,
    minWidth: 150,
  },
  saveBtn: {
    backgroundColor: "#6200EE",
    marginLeft: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  saveText: { color: "#fff", fontWeight: "bold" },
});
