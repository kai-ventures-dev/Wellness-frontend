export const mockHealthTrajectories = {
  cholesterol: {
    current: 195,
    predicted: {
      "3months": 185,
      "6months": 175,
      "12months": 170
    },
    scenarios: [
      {
        name: "Maintain Current Activity",
        trajectory: [195, 190, 185, 180, 175, 170],
        months: [0, 2, 4, 6, 9, 12]
      },
      {
        name: "Increase Activity by 20%",
        trajectory: [195, 188, 180, 172, 165, 160],
        months: [0, 2, 4, 6, 9, 12]
      },
      {
        name: "Decrease Activity",
        trajectory: [195, 198, 200, 205, 210, 215],
        months: [0, 2, 4, 6, 9, 12]
      }
    ]
  },
  bloodPressure: {
    current: { systolic: 125, diastolic: 82 },
    predicted: {
      "3months": { systolic: 122, diastolic: 80 },
      "6months": { systolic: 120, diastolic: 78 },
      "12months": { systolic: 118, diastolic: 76 }
    }
  }
};

export const mockInterventionPredictions = [
  {
    intervention: "Increase cardio to 5x/week",
    predictedImprovement: {
      cholesterol: -15,
      bloodPressure: { systolic: -5, diastolic: -3 },
      timeframe: "3 months"
    },
    confidence: 0.85
  },
  {
    intervention: "Add strength training 3x/week",
    predictedImprovement: {
      bloodSugar: -8,
      metabolism: "+12%",
      timeframe: "6 months"
    },
    confidence: 0.78
  },
  {
    intervention: "Daily 30-min walk",
    predictedImprovement: {
      inflammation: -25,
      generalHealth: "+10%",
      timeframe: "2 months"
    },
    confidence: 0.72
  }
];

export const mockPreventionStrategies = [
  {
    risk: "Cardiovascular Disease",
    currentRisk: "Moderate",
    strategy: "Maintain current activity level + dietary adjustments",
    predictedRisk: "Low",
    timeframe: "12 months",
    actions: [
      "Continue cardio 4x/week",
      "Reduce saturated fat intake",
      "Monitor blood pressure monthly"
    ]
  },
  {
    risk: "Type 2 Diabetes",
    currentRisk: "Low",
    strategy: "Maintain healthy activity patterns",
    predictedRisk: "Low",
    timeframe: "12 months",
    actions: [
      "Continue strength training",
      "Monitor blood sugar quarterly",
      "Maintain current diet"
    ]
  }
];

