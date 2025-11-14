import React, { useState } from "react";
import Layout from "../components/layout/Layout";
import { useTheme } from "../context/ThemeContext";

const ActivityCoaching = () => {
  const { theme } = useTheme();
  const [selectedGoal, setSelectedGoal] = useState("cholesterol");
  const isDark = theme === "dark";

  const coachingPlans = {
    cholesterol: {
      goal: "Lower Cholesterol",
      current: "195 mg/dL",
      target: "170 mg/dL",
      timeframe: "3 months",
      activities: [
        {
          activity: "Running",
          frequency: "4x per week",
          duration: "30-45 minutes",
          intensity: "Moderate",
          reason: "Cardio exercise directly improves cholesterol levels"
        },
        {
          activity: "Walking",
          frequency: "Daily",
          duration: "30 minutes",
          intensity: "Light",
          reason: "Consistent movement supports cardiovascular health"
        },
        {
          activity: "Strength Training",
          frequency: "2x per week",
          duration: "45 minutes",
          intensity: "Moderate-High",
          reason: "Builds muscle and improves metabolism"
        }
      ],
      progress: 65,
      motivationalMessage: "You're making great progress! Your consistent running routine is paying off."
    },
    bloodPressure: {
      goal: "Manage Blood Pressure",
      current: "125/82 mmHg",
      target: "120/80 mmHg",
      timeframe: "2 months",
      activities: [
        {
          activity: "Yoga",
          frequency: "4-5x per week",
          duration: "30-40 minutes",
          intensity: "Light-Moderate",
          reason: "Yoga reduces stress and improves BP"
        },
        {
          activity: "Walking",
          frequency: "Daily",
          duration: "30 minutes",
          intensity: "Light",
          reason: "Regular movement helps maintain healthy BP"
        }
      ],
      progress: 75,
      motivationalMessage: "Excellent work! Your yoga practice is showing positive results."
    },
    general: {
      goal: "Overall Health Improvement",
      current: "Good",
      target: "Excellent",
      timeframe: "6 months",
      activities: [
        {
          activity: "Mixed Cardio",
          frequency: "3-4x per week",
          duration: "30-45 minutes",
          intensity: "Moderate",
          reason: "Variety keeps you engaged and targets multiple health markers"
        },
        {
          activity: "Strength Training",
          frequency: "2-3x per week",
          duration: "45 minutes",
          intensity: "Moderate-High",
          reason: "Builds strength and improves metabolism"
        }
      ],
      progress: 58,
      motivationalMessage: "Keep up the momentum! Consistency is key to long-term health."
    }
  };

  const currentPlan = coachingPlans[selectedGoal];

  return (
    <Layout>
      <div className="w-full py-4 px-4">
        <div className="w-full">
          <div className="w-full">
            <h2 className={`mb-4 text-2xl font-bold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
              Activity Intelligence & Coaching
            </h2>
            <p className={`mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              Get personalized activity recommendations based on your health goals
            </p>
          </div>
        </div>

        {/* Goal Selection */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h5 className={`mb-3 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                Select Your Health Goal
              </h5>
              <div className="flex gap-2">
                <button
                  type="button"
                  className={`px-4 py-2 rounded-full transition-colors ${
                    selectedGoal === "cholesterol"
                      ? "bg-[#00B9ED] text-white"
                      : isDark
                      ? "border border-gray-600 text-gray-300 hover:bg-gray-800"
                      : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                  onClick={() => setSelectedGoal("cholesterol")}
                >
                  Lower Cholesterol
                </button>
                <button
                  type="button"
                  className={`px-4 py-2 rounded-full transition-colors ${
                    selectedGoal === "bloodPressure"
                      ? "bg-[#00B9ED] text-white"
                      : isDark
                      ? "border border-gray-600 text-gray-300 hover:bg-gray-800"
                      : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                  onClick={() => setSelectedGoal("bloodPressure")}
                >
                  Manage BP
                </button>
                <button
                  type="button"
                  className={`px-4 py-2 rounded-full transition-colors ${
                    selectedGoal === "general"
                      ? "bg-[#00B9ED] text-white"
                      : isDark
                      ? "border border-gray-600 text-gray-300 hover:bg-gray-800"
                      : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                  onClick={() => setSelectedGoal("general")}
                >
                  General Health
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="h-full">
            <div className={`h-full rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h6 className={`text-lg font-semibold mb-3 ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                Goal Progress
              </h6>
              <div className="mb-3">
                <div className="flex justify-between mb-2">
                  <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                    {currentPlan.goal}
                  </span>
                  <span className={isDark ? "text-gray-200" : "text-gray-900"}>
                    {currentPlan.progress}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
                  <div
                    className="h-full bg-[#00B9ED] flex items-center justify-center text-white text-xs font-medium transition-all"
                    style={{ width: `${currentPlan.progress}%` }}
                  >
                    {currentPlan.progress}%
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <small className={isDark ? "text-gray-400" : "text-gray-600"}>
                  <strong>Current:</strong> {currentPlan.current}
                  <br />
                  <strong>Target:</strong> {currentPlan.target}
                  <br />
                  <strong>Timeframe:</strong> {currentPlan.timeframe}
                </small>
              </div>
            </div>
          </div>
          <div className="h-full">
            <div className={`h-full rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h6 className={`text-lg font-semibold mb-3 ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                <i className="bi bi-chat-heart mr-2 text-[#00B9ED]"></i>
                Coach Message
              </h6>
              <p className={isDark ? "text-gray-300" : "text-gray-600"}>
                {currentPlan.motivationalMessage}
              </p>
            </div>
          </div>
        </div>

        {/* Personalized Activity Plan */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h5 className={`mb-4 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                Your Personalized Activity Plan
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentPlan.activities.map((activity, idx) => (
                  <div key={idx} className="h-full">
                    <div className={`h-full rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-50"} border-0 p-4`}>
                      <h6 className="text-lg font-semibold text-[#00B9ED] mb-2">
                        {activity.activity}
                      </h6>
                      <div className="mb-2">
                        <small className={isDark ? "text-gray-400" : "text-gray-600"}>
                          <strong>Frequency:</strong> {activity.frequency}
                          <br />
                          <strong>Duration:</strong> {activity.duration}
                          <br />
                          <strong>Intensity:</strong> {activity.intensity}
                        </small>
                      </div>
                      <div className={`p-2 rounded mb-0 ${isDark ? "bg-gray-700" : "bg-blue-50"}`}>
                        <small className={isDark ? "text-gray-300" : "text-gray-700"}>{activity.reason}</small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="w-full">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h5 className={`mb-3 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                <i className="bi bi-robot mr-2 text-[#00B9ED]"></i>
                AI Recommendations
              </h5>
              <div className="space-y-2">
                <div className={`p-4 rounded-lg border ${isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
                  <div className="flex w-full justify-between mb-2">
                    <h6 className="text-lg font-semibold text-[#00B9ED]">
                      Increase Cardio Frequency
                    </h6>
                    <small className={isDark ? "text-gray-400" : "text-gray-600"}>High Priority</small>
                  </div>
                  <p className={`mb-0 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                    Based on your progress, increasing cardio to 5x per week could accelerate your results by 20%.
                  </p>
                </div>
                <div className={`p-4 rounded-lg border ${isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
                  <div className="flex w-full justify-between mb-2">
                    <h6 className="text-lg font-semibold text-[#00B9ED]">
                      Add Recovery Days
                    </h6>
                    <small className={isDark ? "text-gray-400" : "text-gray-600"}>Medium Priority</small>
                  </div>
                  <p className={`mb-0 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                    Consider adding 1-2 active recovery days per week with light walking or yoga.
                  </p>
                </div>
                <div className={`p-4 rounded-lg border ${isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
                  <div className="flex w-full justify-between mb-2">
                    <h6 className="text-lg font-semibold text-[#00B9ED]">
                      Track Your Progress
                    </h6>
                    <small className={isDark ? "text-gray-400" : "text-gray-600"}>Low Priority</small>
                  </div>
                  <p className={`mb-0 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                    Log your activities consistently to get more accurate insights and recommendations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ActivityCoaching;
