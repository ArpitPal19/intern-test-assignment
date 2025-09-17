
# Intern Test Assignment

A small **Expo (React Native + TypeScript)** app with two screens:

1. **Home Screen (Browse Classes)** – Displays a list of classes with filters, booking simulation, and empty/loading states.  
2. **Profile Screen** – Shows user information with editable name (stored locally).

---

## 🚀 Setup & Run

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)  
  Install globally:
  ```bash
  npm install -g expo-cli


Clone & Install

git clone https://github.com/<your-username>/intern-test-assignment.git
cd intern-test-assignment
npm install


Start the app

npx expo start
Press w → run in web browser
Scan QR code in Expo Go app → run on phone


Project Structure

src/
 ├── screens/
 │   ├── HomeScreen.tsx        # Browse classes with filters & booking
 │   └── ProfileScreen.tsx     # User profile with editable name
 │
 ├── components/
 │   ├── ClassCard.tsx         # Class display card with booking button
 │   ├── FilterChips.tsx       # Level filter (Beginner/Intermediate/Advanced)
 │   └── InstructorDropdown.tsx# Instructor filter (dropdown)
 │
 ├── data/
 │   ├── mockClasses.ts        # Sample class list
 │   └── mockUser.ts           # Sample user profile
 │
 ├── utils/
 │   └── booking.ts            # Booking simulation (15% failure chance)
 │
 ├── navigation/
 │   └── AppNavigator.tsx      # Bottom tab navigation (Home/Profile)
 │
 └── types/
     └── index.ts              # TypeScript interfaces


Features

Home Screen

1.Class List with:

   Class name

   Level (Beginner / Intermediate / Advanced)

   Instructor

   Center name

2.Filters:

   Level (chips)

   Instructor (dropdown)

3.Booking Flow:

   Quick Book button

   Optimistic update

   15% chance of failure → rollback & error toast

4.States:

   Loading spinner (1.5s on startup)

   Empty state (message + "Clear Filters" button)


Profile Screen

1.Avatar placeholder (circle with initial)

2.User Info:

   Name (editable inline)

   Mobile number

   Membership credits

   City, Joined date

3.Edit Name:

   Inline input + save button

   Persisted locally via AsyncStorage


Demo (Screen Recording)

1.Browse classes with filters

2.Quick Book success & failure cases

3.Profile screen with editable name


Link : https://drive.google.com/file/d/1naM2C-0So090D9gwWgxQzqJlh5W3rub5/view?usp=sharing