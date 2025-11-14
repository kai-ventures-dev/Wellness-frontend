import React from "react";
import Layout from "../components/layout/Layout";
import { mockCorrelations, mockActivityEffectiveness } from "../data/mockHealthMetrics";
import { useTheme } from "../context/ThemeContext";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ActivityHealthCorrelation = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const correlationData = {
    labels: mockCorrelations.map(c => c.activity),
    datasets: [
      {
        label: "Correlation Score",
        data: mockCorrelations.map(c => c.correlation * 100),
        backgroundColor: "#00B9ED",
        borderColor: "#00B9ED",
        borderWidth: 2
      }
    ]
  };

  const effectivenessData = {
    labels: mockActivityEffectiveness.map(a => a.activity),
    datasets: [
      {
        label: "Effectiveness Score",
        data: mockActivityEffectiveness.map(a => a.effectiveness),
        backgroundColor: [
          "#00B9ED",
          "#4ECDC4",
          "#95E1D3",
          "#F38181"
        ],
        borderWidth: 1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: true
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + "%";
          }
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
              Activity-Health Correlation Dashboard
            </h2>
            <p className={`mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              Discover how your activities impact your health metrics
            </p>
          </div>
        </div>

        {/* Correlation Chart */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h5 className={`mb-4 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                Activity-Health Correlations
              </h5>
              <div className="h-[300px]">
                <Bar data={correlationData} options={chartOptions} />
              </div>
            </div>
          </div>
        </div>

        {/* Correlation Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {mockCorrelations.map((correlation, idx) => (
            <div key={idx} className="h-full">
              <div className={`h-full rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h6 className="text-lg font-semibold mb-1 text-[#00B9ED]">
                      {correlation.activity} → {correlation.healthMetric}
                    </h6>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      correlation.impact === "strong" ? "bg-green-100 text-green-800" :
                      correlation.impact === "moderate" ? "bg-yellow-100 text-yellow-800" :
                      "bg-blue-100 text-blue-800"
                    }`}>
                      {correlation.impact} correlation
                    </span>
                  </div>
                  <div className="text-right">
                    <h4 className="mb-0 text-[#00B9ED] text-2xl font-bold">
                      {(correlation.correlation * 100).toFixed(0)}%
                    </h4>
                    <small className={isDark ? "text-gray-400" : "text-gray-600"}>correlation</small>
                  </div>
                </div>
                <p className={`mb-3 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                  {correlation.description}
                </p>
                <div className={`p-2 rounded ${isDark ? "bg-gray-800" : "bg-blue-50"} mb-0`}>
                  <small className={isDark ? "text-gray-300" : "text-gray-700"}>
                    <strong>Evidence:</strong> {correlation.evidence}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Effectiveness Scoring */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h5 className={`mb-4 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                Activity Effectiveness Scores
              </h5>
              <div className="h-[300px]">
                <Bar data={effectivenessData} options={chartOptions} />
              </div>
            </div>
          </div>
        </div>

        {/* Effectiveness Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockActivityEffectiveness.map((activity, idx) => (
            <div key={idx} className="h-full">
              <div className={`h-full rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
                <div className="flex justify-between items-center mb-3">
                  <h6 className="text-lg font-semibold mb-0 text-[#00B9ED]">
                    {activity.activity}
                  </h6>
                  <div className="text-right">
                    <h4 className="mb-0 text-[#00B9ED] text-2xl font-bold">
                      {activity.effectiveness}%
                    </h4>
                    <small className={isDark ? "text-gray-400" : "text-gray-600"}>effectiveness</small>
                  </div>
                </div>
                <div className="mb-3">
                  <strong className={isDark ? "text-gray-200" : "text-gray-900"}>
                    Health Impact:
                  </strong>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activity.healthImpact.map((impact, i) => (
                      <span key={i} className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {impact}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`p-2 rounded mb-0 ${isDark ? "bg-gray-800" : "bg-green-50"}`}>
                  <small className={isDark ? "text-gray-300" : "text-gray-700"}>
                    <strong>Recommendation:</strong> {activity.recommendation}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default ActivityHealthCorrelation;
