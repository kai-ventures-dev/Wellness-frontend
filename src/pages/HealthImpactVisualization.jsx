import React from "react";
import Layout from "../components/layout/Layout";
import { mockHealthMetrics } from "../data/mockHealthMetrics";
import { mockActivities } from "../data/mockActivities";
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
  Legend,
  Filler
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const HealthImpactVisualization = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Cholesterol trend with activity markers
  const cholesterolData = {
    labels: mockHealthMetrics.cholesterol.history.map(h => 
      new Date(h.date).toLocaleDateString("en-US", { month: "short" })
    ),
    datasets: [
      {
        label: "Cholesterol (mg/dL)",
        data: mockHealthMetrics.cholesterol.history.map(h => h.value),
        borderColor: "#00B9ED",
        backgroundColor: "rgba(0, 185, 237, 0.1)",
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8
      },
      {
        label: "Target Range",
        data: Array(mockHealthMetrics.cholesterol.history.length).fill(200),
        borderColor: "#FF6B6B",
        borderDash: [5, 5],
        fill: false,
        pointRadius: 0
      }
    ]
  };

  // Blood Pressure trend
  const bloodPressureData = {
    labels: mockHealthMetrics.bloodPressure.history.map(h => 
      new Date(h.date).toLocaleDateString("en-US", { month: "short" })
    ),
    datasets: [
      {
        label: "Systolic",
        data: mockHealthMetrics.bloodPressure.history.map(h => h.systolic),
        borderColor: "#4ECDC4",
        backgroundColor: "rgba(78, 205, 196, 0.1)",
        fill: true,
        tension: 0.4
      },
      {
        label: "Diastolic",
        data: mockHealthMetrics.bloodPressure.history.map(h => h.diastolic),
        borderColor: "#95E1D3",
        backgroundColor: "rgba(149, 225, 211, 0.1)",
        fill: true,
        tension: 0.4
      }
    ]
  };

  // Inflammation trend
  const inflammationData = {
    labels: mockHealthMetrics.inflammation.history.map(h => 
      new Date(h.date).toLocaleDateString("en-US", { month: "short" })
    ),
    datasets: [
      {
        label: "CRP (mg/L)",
        data: mockHealthMetrics.inflammation.history.map(h => h.value),
        borderColor: "#F38181",
        backgroundColor: "rgba(243, 129, 129, 0.1)",
        fill: true,
        tension: 0.4
      },
      {
        label: "Target Range",
        data: Array(mockHealthMetrics.inflammation.history.length).fill(3.0),
        borderColor: "#FF6B6B",
        borderDash: [5, 5],
        fill: false,
        pointRadius: 0
      }
    ]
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
        beginAtZero: false
      }
    }
  };

  // Activity markers for timeline
  const activityMarkers = mockActivities.slice(0, 4).map(activity => ({
    date: new Date(activity.date),
    type: activity.type,
    description: activity.description
  }));

  return (
    <Layout>
      <div className="w-full py-4 px-4">
        <div className="w-full">
          <div className="w-full">
            <h2 className={`mb-4 text-2xl font-bold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
              Health Impact Visualization
            </h2>
            <p className={`mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              Visualize how your activities correlate with health metric improvements
            </p>
          </div>
        </div>

        {/* Cholesterol Chart */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <div className="flex justify-between items-center mb-3">
                <h5 className={`text-lg font-semibold mb-0 ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                  Cholesterol Trend
                </h5>
                <div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    mockHealthMetrics.cholesterol.trend === "improving" ? "bg-green-100 text-green-800" :
                    mockHealthMetrics.cholesterol.trend === "stable" ? "bg-blue-100 text-blue-800" :
                    "bg-yellow-100 text-yellow-800"
                  }`}>
                    {mockHealthMetrics.cholesterol.trend}
                  </span>
                </div>
              </div>
              <div className="h-[300px]">
                <Line data={cholesterolData} options={chartOptions} />
              </div>
              <div className="mt-3">
                <small className={isDark ? "text-gray-400" : "text-gray-600"}>
                  <strong>Current:</strong> {mockHealthMetrics.cholesterol.current} {mockHealthMetrics.cholesterol.unit} | 
                  <strong> Target:</strong> &lt; {mockHealthMetrics.cholesterol.referenceRange.max} {mockHealthMetrics.cholesterol.unit}
                </small>
              </div>
            </div>
          </div>
        </div>

        {/* Blood Pressure Chart */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <div className="flex justify-between items-center mb-3">
                <h5 className={`text-lg font-semibold mb-0 ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                  Blood Pressure Trend
                </h5>
                <div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    mockHealthMetrics.bloodPressure.trend === "improving" ? "bg-green-100 text-green-800" :
                    mockHealthMetrics.bloodPressure.trend === "stable" ? "bg-blue-100 text-blue-800" :
                    "bg-yellow-100 text-yellow-800"
                  }`}>
                    {mockHealthMetrics.bloodPressure.trend}
                  </span>
                </div>
              </div>
              <div className="h-[300px]">
                <Line data={bloodPressureData} options={chartOptions} />
              </div>
              <div className="mt-3">
                <small className={isDark ? "text-gray-400" : "text-gray-600"}>
                  <strong>Current:</strong> {mockHealthMetrics.bloodPressure.systolic}/{mockHealthMetrics.bloodPressure.diastolic} {mockHealthMetrics.bloodPressure.unit}
                </small>
              </div>
            </div>
          </div>
        </div>

        {/* Inflammation Chart */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <div className="flex justify-between items-center mb-3">
                <h5 className={`text-lg font-semibold mb-0 ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                  Inflammation Markers (CRP)
                </h5>
                <div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    mockHealthMetrics.inflammation.trend === "improving" ? "bg-green-100 text-green-800" :
                    mockHealthMetrics.inflammation.trend === "stable" ? "bg-blue-100 text-blue-800" :
                    "bg-yellow-100 text-yellow-800"
                  }`}>
                    {mockHealthMetrics.inflammation.trend}
                  </span>
                </div>
              </div>
              <div className="h-[300px]">
                <Line data={inflammationData} options={chartOptions} />
              </div>
              <div className="mt-3">
                <small className={isDark ? "text-gray-400" : "text-gray-600"}>
                  <strong>Current:</strong> {mockHealthMetrics.inflammation.crp} {mockHealthMetrics.inflammation.unit} | 
                  <strong> Target:</strong> &lt; {mockHealthMetrics.inflammation.referenceRange.max} {mockHealthMetrics.inflammation.unit}
                </small>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="w-full">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <h5 className={`mb-4 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                Recent Activity Timeline
              </h5>
              <div>
                {activityMarkers.map((marker, idx) => (
                  <div key={idx} className="flex mb-3">
                    <div className="mr-3">
                      <div className="w-10 h-10 rounded-full bg-[#00B9ED] text-white flex items-center justify-center">
                        <i className="bi bi-activity"></i>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <strong className={isDark ? "text-gray-200" : "text-gray-900"}>
                          {marker.type}
                        </strong>
                        <small className={isDark ? "text-gray-400" : "text-gray-600"}>
                          {marker.date.toLocaleDateString("en-US", { 
                            month: "short", 
                            day: "numeric",
                            hour: "numeric",
                            minute: "2-digit"
                          })}
                        </small>
                      </div>
                      <p className={`mb-0 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                        {marker.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HealthImpactVisualization;
