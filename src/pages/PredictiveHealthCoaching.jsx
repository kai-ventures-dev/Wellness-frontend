import React, { useState } from "react";
import Layout from "../components/layout/Layout";
import { mockHealthTrajectories, mockInterventionPredictions } from "../data/mockPredictions";
import { useTheme } from "../context/ThemeContext";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const PredictiveHealthCoaching = () => {
  const { theme } = useTheme();
  const [selectedScenario, setSelectedScenario] = useState("maintain");
  const isDark = theme === "dark";

  const cholesterolData = {
    labels: mockHealthTrajectories.cholesterol.scenarios[0].months.map(m => `${m}M`),
    datasets: mockHealthTrajectories.cholesterol.scenarios.map((scenario, idx) => ({
      label: scenario.name,
      data: scenario.trajectory,
      borderColor: idx === 0 ? "#00B9ED" : idx === 1 ? "#4ECDC4" : "#FF6B6B",
      backgroundColor: idx === 0 ? "rgba(0, 185, 237, 0.1)" : idx === 1 ? "rgba(78, 205, 196, 0.1)" : "rgba(255, 107, 107, 0.1)",
      fill: true,
      tension: 0.4,
      borderDash: idx === 2 ? [5, 5] : []
    }))
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top"
      },
      tooltip: {
        enabled: true
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        title: {
          display: true,
          text: "Cholesterol (mg/dL)"
        }
      }
    }
  };

  return (
    <Layout>
      <div className="w-full py-4 px-4">
        <div className="w-full">
          <div className="w-full">
            <h2 className={`mb-4 text-2xl font-bold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
              Predictive Health Coaching
            </h2>
            <p className={`mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              Forecast your health improvements based on activity changes
            </p>
          </div>
        </div>

        {/* Health Trajectory Prediction */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h5 className={`mb-4 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                12-Month Cholesterol Trajectory Forecast
              </h5>
              <div className="h-[400px]">
                <Line data={cholesterolData} options={chartOptions} />
              </div>
              <div className="mt-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className={`text-center p-3 rounded ${isDark ? "bg-gray-800" : "bg-gray-50"}`}>
                    <h6 className={isDark ? "text-gray-200" : "text-gray-900"}>Current</h6>
                    <h4 className="text-[#00B9ED] text-2xl font-bold">
                      {mockHealthTrajectories.cholesterol.current} mg/dL
                    </h4>
                  </div>
                  <div className={`text-center p-3 rounded ${isDark ? "bg-gray-800" : "bg-gray-50"}`}>
                    <h6 className={isDark ? "text-gray-200" : "text-gray-900"}>6 Months</h6>
                    <h4 className="text-[#4ECDC4] text-2xl font-bold">
                      {mockHealthTrajectories.cholesterol.predicted["6months"]} mg/dL
                    </h4>
                  </div>
                  <div className={`text-center p-3 rounded ${isDark ? "bg-gray-800" : "bg-gray-50"}`}>
                    <h6 className={isDark ? "text-gray-200" : "text-gray-900"}>12 Months</h6>
                    <h4 className="text-[#95E1D3] text-2xl font-bold">
                      {mockHealthTrajectories.cholesterol.predicted["12months"]} mg/dL
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scenario Planning */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h5 className={`mb-4 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                Activity Scenario Planning
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {mockHealthTrajectories.cholesterol.scenarios.map((scenario, idx) => (
                  <div key={idx} className="h-full">
                    <div 
                      className={`h-full rounded-lg border-0 shadow-sm cursor-pointer transition-all ${
                        selectedScenario === scenario.name.toLowerCase().replace(/\s+/g, "") 
                          ? "border-2 border-[#00B9ED]" 
                          : "border border-transparent"
                      } ${isDark ? "bg-gray-800" : "bg-white"} p-4`}
                      onClick={() => setSelectedScenario(scenario.name.toLowerCase().replace(/\s+/g, ""))}
                    >
                      <h6 className="text-lg font-semibold text-[#00B9ED] mb-2">
                        {scenario.name}
                      </h6>
                      <div className="mb-3">
                        <strong className={isDark ? "text-gray-200" : "text-gray-900"}>
                          Predicted Outcome:
                        </strong>
                        <p className={`mb-0 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                          {scenario.trajectory[scenario.trajectory.length - 1]} mg/dL in 12 months
                        </p>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2 overflow-hidden">
                        <div
                          className="h-full transition-all"
                          style={{
                            width: `${((scenario.trajectory[0] - scenario.trajectory[scenario.trajectory.length - 1]) / scenario.trajectory[0]) * 100}%`,
                            backgroundColor: idx === 0 ? "#00B9ED" : idx === 1 ? "#4ECDC4" : "#FF6B6B"
                          }}
                        />
                      </div>
                      <small className={isDark ? "text-gray-400" : "text-gray-600"}>
                        {scenario.trajectory[0] - scenario.trajectory[scenario.trajectory.length - 1]} mg/dL improvement
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Intervention Predictions */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h5 className={`mb-4 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                Intervention Effectiveness Predictions
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {mockInterventionPredictions.map((intervention, idx) => (
                  <div key={idx} className="h-full">
                    <div className={`h-full rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-50"} border-0 p-4`}>
                      <h6 className="text-lg font-semibold text-[#00B9ED] mb-3">
                        {intervention.intervention}
                      </h6>
                      <div className="mb-3">
                        <strong className={isDark ? "text-gray-200" : "text-gray-900"}>
                          Predicted Improvements:
                        </strong>
                        <ul className={`mt-2 space-y-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                          {Object.entries(intervention.predictedImprovement).map(([key, value]) => (
                            key !== "timeframe" && (
                              <li key={key}>
                                {key}: {typeof value === "object" ? `${value.systolic}/${value.diastolic}` : value}
                              </li>
                            )
                          ))}
                        </ul>
                        <small className={isDark ? "text-gray-400" : "text-gray-600"}>
                          Timeframe: {intervention.predictedImprovement.timeframe}
                        </small>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          intervention.confidence > 0.8 ? "bg-green-100 text-green-800" :
                          intervention.confidence > 0.7 ? "bg-yellow-100 text-yellow-800" :
                          "bg-blue-100 text-blue-800"
                        }`}>
                          {(intervention.confidence * 100).toFixed(0)}% confidence
                        </span>
                        <button
                          className="px-4 py-1.5 bg-[#00B9ED] text-white rounded-full hover:bg-[#00a0d3] transition-colors text-sm font-medium"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Conversation-Based Planning */}
        <div className="w-full">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h5 className={`mb-3 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                <i className="bi bi-chat-dots mr-2 text-[#00B9ED]"></i>
                Conversation-Based Activity Planning
              </h5>
              <div className="flex mb-3">
                <input
                  type="text"
                  className={`flex-1 px-4 py-2 rounded-l-full border border-r-0 ${
                    isDark 
                      ? "bg-gray-800 text-gray-200 border-gray-600" 
                      : "bg-white text-gray-900 border-gray-300"
                  } focus:outline-none focus:ring-2 focus:ring-[#00B9ED]`}
                  placeholder="Ask: 'What if I increase my running to 5x per week?'"
                />
                <button
                  className="px-6 py-2 bg-[#00B9ED] text-white rounded-r-full hover:bg-[#00a0d3] transition-colors font-medium"
                >
                  <i className="bi bi-send mr-2"></i>Ask
                </button>
              </div>
              <div className={`p-3 rounded ${isDark ? "bg-gray-800" : "bg-blue-50"}`}>
                <small className={isDark ? "text-gray-300" : "text-gray-700"}>
                  <strong>Example queries:</strong> "What activities should I do to lower my cholesterol?", 
                  "How much exercise do I need to reach my goal?", 
                  "What's the best workout schedule for me?"
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PredictiveHealthCoaching;
