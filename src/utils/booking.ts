
// Simulate booking with 15% failure chance
export async function simulateBooking(): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fail = Math.random() < 0.15; // 15% chance
      if (fail) reject(new Error("Booking failed! Please try again."));
      else resolve();
    }, 1000); // Simulate network delay
  });
}
