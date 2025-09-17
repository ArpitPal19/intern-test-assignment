

export async function simulateBooking(): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fail = Math.random() < 0.15; 
      if (fail) reject(new Error("Booking failed! Please try again."));
      else resolve();
    }, 1000); 
  });
}
