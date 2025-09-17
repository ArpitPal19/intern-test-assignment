
// import React from "react";
// import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
// import { ClassItem } from "../types";

// interface Props {
//   classItem: ClassItem;
// }

// export default function ClassCard({ classItem }: Props) {
//   return (
//     <View style={styles.card}>
//       <Text style={styles.title}>{classItem.name}</Text>
//       <Text style={styles.meta}>
//         Level: {classItem.level} | Instructor: {classItem.instructor}
//       </Text>
//       <Text style={styles.meta}>Center: {classItem.center}</Text>

//       <TouchableOpacity style={styles.button}>
//         <Text style={styles.buttonText}>Quick Book</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: "#fff",
//     padding: 15,
//     margin: 10,
//     borderRadius: 10,
//     elevation: 2,
//   },
//   title: { fontSize: 18, fontWeight: "bold" },
//   meta: { fontSize: 14, color: "gray", marginTop: 2 },
//   button: {
//     marginTop: 10,
//     backgroundColor: "#6200EE",
//     paddingVertical: 8,
//     borderRadius: 6,
//     alignItems: "center",
//   },
//   buttonText: { color: "#fff", fontWeight: "bold" },
// });


import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ToastAndroid } from "react-native";
import { ClassItem } from "../types";
import { simulateBooking } from "../utils/booking";

interface Props {
  classItem: ClassItem;
}

export default function ClassCard({ classItem }: Props) {
  const [isBooking, setIsBooking] = useState(false);
  const [booked, setBooked] = useState(false);

  const handleBooking = async () => {
    if (booked) return; // Prevent re-booking

    // Optimistic update
    setBooked(true);
    setIsBooking(true);

    try {
      await simulateBooking();
      ToastAndroid.show("Booking successful 🎉", ToastAndroid.SHORT);
    } catch (err: any) {
      // Rollback on failure
      setBooked(false);
      ToastAndroid.show(err.message, ToastAndroid.SHORT);
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{classItem.name}</Text>
      <Text style={styles.meta}>
        Level: {classItem.level} | Instructor: {classItem.instructor}
      </Text>
      <Text style={styles.meta}>Center: {classItem.center}</Text>

      <TouchableOpacity
        style={[styles.button, booked && styles.buttonBooked]}
        onPress={handleBooking}
        disabled={isBooking}
      >
        <Text style={styles.buttonText}>
          {booked ? "Booked" : isBooking ? "Booking..." : "Quick Book"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 15,
    margin: 10,
    borderRadius: 10,
    elevation: 2,
  },
  title: { fontSize: 18, fontWeight: "bold" },
  meta: { fontSize: 14, color: "gray", marginTop: 2 },
  button: {
    marginTop: 10,
    backgroundColor: "#6200EE",
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonBooked: {
    backgroundColor: "green",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
