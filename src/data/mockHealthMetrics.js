export const mockHealthMetrics = {
  cholesterol: {
    current: 195,
    previous: 210,
    unit: "mg/dL",
    trend: "improving",
    referenceRange: { min: 0, max: 200 },
    history: [
      { date: "2024-10-01", value: 220 },
      { date: "2024-11-01", value: 210 },
      { date: "2024-12-01", value: 205 },
      { date: "2025-01-01", value: 195 }
    ]
  },
  bloodPressure: {
    systolic: 125,
    diastolic: 82,
    unit: "mmHg",
    trend: "stable",
    referenceRange: { systolic: { min: 90, max: 120 }, diastolic: { min: 60, max: 80 } },
    history: [
      { date: "2024-10-01", systolic: 130, diastolic: 85 },
      { date: "2024-11-01", systolic: 128, diastolic: 83 },
      { date: "2024-12-01", systolic: 126, diastolic: 82 },
      { date: "2025-01-01", systolic: 125, diastolic: 82 }
    ]
  },
  bloodSugar: {
    current: 95,
    unit: "mg/dL",
    trend: "stable",
    referenceRange: { min: 70, max: 100 },
    history: [
      { date: "2024-10-01", value: 98 },
      { date: "2024-11-01", value: 96 },
      { date: "2024-12-01", value: 94 },
      { date: "2025-01-01", value: 95 }
    ]
  },
  inflammation: {
    crp: 2.1,
    unit: "mg/L",
    trend: "improving",
    referenceRange: { min: 0, max: 3.0 },
    history: [
      { date: "2024-10-01", value: 3.5 },
      { date: "2024-11-01", value: 2.8 },
      { date: "2024-12-01", value: 2.3 },
      { date: "2025-01-01", value: 2.1 }
    ]
  }
};

export const mockCorrelations = [
  {
    activity: "Running",
    healthMetric: "Cholesterol",
    correlation: 0.78,
    impact: "strong",
    description: "Regular running sessions correlate with improved cholesterol levels",
    evidence: "15% improvement observed over 3 months"
  },
  {
    activity: "Yoga",
    healthMetric: "Blood Pressure",
    correlation: 0.65,
    impact: "moderate",
    description: "Yoga practice shows positive correlation with blood pressure management",
    evidence: "Average 5mmHg reduction in systolic pressure"
  },
  {
    activity: "Strength Training",
    healthMetric: "Blood Sugar",
    correlation: 0.72,
    impact: "strong",
    description: "Strength training improves insulin sensitivity",
    evidence: "12% improvement in glucose control"
  },
  {
    activity: "Walking",
    healthMetric: "Inflammation",
    correlation: 0.58,
    impact: "moderate",
    description: "Daily walking reduces inflammatory markers",
    evidence: "CRP levels decreased by 18%"
  }
];

export const mockActivityEffectiveness = [
  {
    activity: "Running",
    effectiveness: 92,
    healthImpact: ["Cholesterol", "Cardiovascular Health"],
    recommendation: "Continue 3-4 times per week"
  },
  {
    activity: "Yoga",
    effectiveness: 78,
    healthImpact: ["Blood Pressure", "Stress"],
    recommendation: "Increase to 4-5 sessions per week"
  },
  {
    activity: "Strength Training",
    effectiveness: 85,
    healthImpact: ["Blood Sugar", "Metabolism"],
    recommendation: "Maintain current frequency"
  },
  {
    activity: "Walking",
    effectiveness: 65,
    healthImpact: ["General Health", "Inflammation"],
    recommendation: "Increase duration to 45+ minutes"
  }
];

