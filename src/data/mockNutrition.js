export const mockNutritionRecommendations = {
  dailyGoals: {
    calories: 2000,
    protein: 150,
    carbs: 200,
    fat: 65,
    fiber: 30
  },
  mealPlan: {
    breakfast: {
      name: "Oatmeal with Berries",
      calories: 350,
      protein: 12,
      carbs: 55,
      fat: 8,
      reason: "High fiber supports cholesterol management"
    },
    lunch: {
      name: "Grilled Chicken Salad",
      calories: 450,
      protein: 35,
      carbs: 25,
      fat: 20,
      reason: "Lean protein supports blood sugar stability"
    },
    dinner: {
      name: "Salmon with Vegetables",
      calories: 550,
      protein: 40,
      carbs: 30,
      fat: 25,
      reason: "Omega-3 supports cardiovascular health"
    },
    snacks: [
      {
        name: "Greek Yogurt with Nuts",
        calories: 200,
        protein: 15,
        reason: "Protein-rich snack maintains energy"
      },
      {
        name: "Apple with Almond Butter",
        calories: 250,
        protein: 8,
        reason: "Balanced macros for sustained energy"
      }
    ]
  },
  supplements: [
    {
      name: "Omega-3 Fish Oil",
      dosage: "1000mg daily",
      reason: "Supports cholesterol management based on your lab results",
      safety: "Safe with current medications",
      evidence: "May reduce triglycerides by 15-30%"
    },
    {
      name: "Vitamin D3",
      dosage: "2000 IU daily",
      reason: "Your levels are slightly below optimal",
      safety: "Safe, no interactions",
      evidence: "Supports immune function and bone health"
    },
    {
      name: "Magnesium",
      dosage: "400mg before bed",
      reason: "May help with blood pressure management",
      safety: "Safe, consult if taking blood pressure meds",
      evidence: "May reduce systolic BP by 2-3 mmHg"
    }
  ],
  restrictions: [
    {
      food: "Processed foods high in trans fats",
      reason: "Negatively impacts cholesterol levels"
    },
    {
      food: "Excessive sodium",
      reason: "May affect blood pressure"
    }
  ]
};

export const mockNutritionScores = {
  overall: 78,
  protein: 85,
  carbs: 72,
  fat: 80,
  fiber: 75,
  vitamins: 82
};

