export const mockAppointmentSummary = {
  patientName: "John Doe",
  appointmentDate: "2025-01-20T10:00:00Z",
  provider: "Dr. Sarah Johnson, Cardiologist",
  summary: {
    chiefComplaint: "Follow-up on cholesterol management",
    recentLabResults: [
      {
        test: "Total Cholesterol",
        value: "195 mg/dL",
        status: "Normal",
        trend: "Improved from 210 mg/dL"
      },
      {
        test: "LDL Cholesterol",
        value: "125 mg/dL",
        status: "Borderline High",
        trend: "Improved from 140 mg/dL"
      },
      {
        test: "Blood Pressure",
        value: "125/82 mmHg",
        status: "Normal",
        trend: "Stable"
      }
    ],
    activitySummary: {
      period: "Last 3 months",
      activities: [
        "Running: 3-4x per week",
        "Strength training: 2x per week",
        "Walking: Daily"
      ],
      impact: "Positive correlation with cholesterol improvement"
    },
    medications: [
      {
        name: "Atorvastatin 20mg",
        frequency: "Daily",
        status: "Current",
        notes: "Continue as prescribed"
      }
    ],
    recommendations: [
      "Continue current activity level",
      "Consider increasing cardio frequency",
      "Follow-up in 3 months"
    ]
  }
};

export const mockMedications = [
  {
    name: "Atorvastatin",
    dosage: "20mg",
    frequency: "Daily",
    purpose: "Cholesterol management"
  },
  {
    name: "Aspirin",
    dosage: "81mg",
    frequency: "Daily",
    purpose: "Cardiovascular protection"
  }
];

export const mockMedicationInteractions = [
  {
    medication1: "Atorvastatin",
    medication2: "Grapefruit Juice",
    severity: "moderate",
    description: "Grapefruit juice can increase statin levels in blood",
    recommendation: "Avoid consuming grapefruit or grapefruit juice"
  },
  {
    medication1: "Atorvastatin",
    medication2: "Alcohol",
    severity: "low",
    description: "Moderate alcohol consumption is generally safe",
    recommendation: "Limit to 1-2 drinks per day"
  }
];

export const mockLabRecommendations = [
  {
    test: "Lipid Panel",
    reason: "Monitor cholesterol management progress",
    frequency: "Every 3 months",
    priority: "high"
  },
  {
    test: "Hemoglobin A1C",
    reason: "Screen for diabetes risk",
    frequency: "Annually",
    priority: "medium"
  },
  {
    test: "Complete Blood Count",
    reason: "Routine health screening",
    frequency: "Annually",
    priority: "low"
  }
];

