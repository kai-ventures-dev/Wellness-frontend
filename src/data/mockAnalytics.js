export const mockTrajectoryData = {
  cholesterol: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    current: [195, 192, 190, 188, 186, 184, 182, 180, 178, 176, 174, 172],
    predicted: [195, 192, 190, 188, 186, 184, 182, 180, 178, 176, 174, 172],
    target: 170
  },
  bloodPressure: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    systolic: [125, 124, 123, 122, 121, 120, 119, 118, 118, 118, 118, 118],
    diastolic: [82, 81, 80, 79, 78, 78, 77, 76, 76, 76, 76, 76]
  }
};

export const mockInterventionEffectiveness = [
  {
    intervention: "Cardio Exercise 4x/week",
    effectiveness: 0.85,
    impact: "High",
    metrics: ["Cholesterol", "Blood Pressure"],
    timeframe: "3-6 months"
  },
  {
    intervention: "Strength Training 3x/week",
    effectiveness: 0.78,
    impact: "High",
    metrics: ["Blood Sugar", "Metabolism"],
    timeframe: "6-12 months"
  },
  {
    intervention: "Dietary Changes",
    effectiveness: 0.72,
    impact: "Moderate-High",
    metrics: ["Cholesterol", "Weight"],
    timeframe: "2-3 months"
  },
  {
    intervention: "Stress Management",
    effectiveness: 0.65,
    impact: "Moderate",
    metrics: ["Blood Pressure", "Inflammation"],
    timeframe: "1-2 months"
  }
];

export const mockLongTermTrends = {
  healthScore: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    values: [72, 74, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85]
  },
  activityConsistency: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    values: [75, 78, 82, 85, 88, 90, 92, 93, 94, 95, 96, 97]
  }
};

