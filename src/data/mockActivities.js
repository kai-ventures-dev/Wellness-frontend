export const mockActivities = [
  {
    id: 1,
    type: "Running",
    description: "Morning run in the park",
    duration: 30,
    intensity: "moderate",
    date: "2025-01-15T07:00:00Z",
    calories: 320,
    distance: 5.2,
    heartRate: { avg: 145, max: 165 }
  },
  {
    id: 2,
    type: "Walking",
    description: "Evening walk with dog",
    duration: 45,
    intensity: "light",
    date: "2025-01-14T18:00:00Z",
    calories: 180,
    distance: 3.5,
    heartRate: { avg: 95, max: 110 }
  },
  {
    id: 3,
    type: "Gym",
    description: "Strength training session",
    duration: 60,
    intensity: "high",
    date: "2025-01-13T17:00:00Z",
    calories: 450,
    exercises: ["Squats", "Deadlifts", "Bench Press"]
  },
  {
    id: 4,
    type: "Yoga",
    description: "Evening yoga session",
    duration: 40,
    intensity: "light",
    date: "2025-01-12T19:00:00Z",
    calories: 150,
    style: "Hatha"
  },
  {
    id: 5,
    type: "Cycling",
    description: "Bike ride to work",
    duration: 25,
    intensity: "moderate",
    date: "2025-01-11T08:00:00Z",
    calories: 280,
    distance: 8.5
  },
  {
    id: 6,
    type: "Swimming",
    description: "Pool swimming laps",
    duration: 45,
    intensity: "moderate",
    date: "2025-01-10T16:00:00Z",
    calories: 380,
    laps: 20
  }
];

export const quickActivityTypes = [
  { name: "Walk", icon: "bi-walking", color: "#00B9ED" },
  { name: "Run", icon: "bi-lightning", color: "#FF6B6B" },
  { name: "Gym", icon: "bi-dumbbell", color: "#4ECDC4" },
  { name: "Yoga", icon: "bi-flower1", color: "#95E1D3" },
  { name: "Cycle", icon: "bi-bicycle", color: "#F38181" },
  { name: "Swim", icon: "bi-water", color: "#AA96DA" }
];

export const activitySuggestions = [
  {
    title: "Cardio for Heart Health",
    description: "30 minutes of moderate cardio can improve your cholesterol levels",
    type: "Running",
    duration: 30,
    reason: "Based on your recent lab results showing elevated cholesterol"
  },
  {
    title: "Strength Training",
    description: "Build muscle to improve metabolic health",
    type: "Gym",
    duration: 45,
    reason: "Helps with insulin sensitivity"
  },
  {
    title: "Evening Walk",
    description: "Light activity to wind down",
    type: "Walking",
    duration: 20,
    reason: "Improves sleep quality"
  }
];

