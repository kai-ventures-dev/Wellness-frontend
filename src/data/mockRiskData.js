export const mockRiskFactors = [
  {
    factor: "Family History",
    category: "Cardiovascular Disease",
    impact: "moderate",
    score: 0.35,
    description: "Father had heart disease at age 58"
  },
  {
    factor: "Elevated Cholesterol",
    category: "Cardiovascular Disease",
    impact: "moderate",
    score: 0.42,
    description: "Current LDL: 195 mg/dL (borderline high)"
  },
  {
    factor: "Physical Activity",
    category: "Cardiovascular Disease",
    impact: "positive",
    score: -0.25,
    description: "Regular exercise reduces risk"
  },
  {
    factor: "Blood Pressure",
    category: "Cardiovascular Disease",
    impact: "low",
    score: 0.15,
    description: "Slightly elevated but manageable"
  },
  {
    factor: "Age",
    category: "Type 2 Diabetes",
    impact: "low",
    score: 0.20,
    description: "Age 42 - moderate risk factor"
  },
  {
    factor: "Activity Level",
    category: "Type 2 Diabetes",
    impact: "positive",
    score: -0.30,
    description: "Active lifestyle reduces risk significantly"
  }
];

export const mockRiskScores = {
  cardiovascular: {
    current: 0.28,
    level: "Moderate",
    trend: "improving",
    factors: 4,
    positiveFactors: 1
  },
  diabetes: {
    current: 0.15,
    level: "Low",
    trend: "stable",
    factors: 2,
    positiveFactors: 1
  },
  overall: {
    score: 0.22,
    level: "Low-Moderate",
    trend: "improving"
  }
};

export const mockPreventionPlans = [
  {
    risk: "Cardiovascular Disease",
    actions: [
      {
        action: "Maintain cardio exercise 4x/week",
        impact: "high",
        timeframe: "ongoing"
      },
      {
        action: "Reduce saturated fat intake",
        impact: "high",
        timeframe: "immediate"
      },
      {
        action: "Monitor cholesterol quarterly",
        impact: "medium",
        timeframe: "ongoing"
      }
    ],
    expectedOutcome: "Reduce risk to Low level within 12 months"
  },
  {
    risk: "Type 2 Diabetes",
    actions: [
      {
        action: "Continue strength training",
        impact: "high",
        timeframe: "ongoing"
      },
      {
        action: "Maintain healthy weight",
        impact: "high",
        timeframe: "ongoing"
      }
    ],
    expectedOutcome: "Maintain Low risk level"
  }
];

