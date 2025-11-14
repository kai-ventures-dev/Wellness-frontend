import React from "react";
import Layout from "../components/layout/Layout";
import { mockTrajectoryData, mockInterventionEffectiveness, mockLongTermTrends } from "../data/mockAnalytics";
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

const AdvancedAnalytics = () => {
  const { theme } = useTheme();

  const trajectoryData = {
    labels: mockTrajectoryData.cholesterol.months,
    datasets: [
      {
        label: "Current Trajectory",
        data: mockTrajectoryData.cholesterol.current,
        borderColor: "#00B9ED",
        backgroundColor: "rgba(0, 185, 237, 0.1)",
        fill: true,
        tension: 0.4
      },
      {
        label: "Predicted Trajectory",
        data: mockTrajectoryData.cholesterol.predicted,
        borderColor: "#4ECDC4",
        backgroundColor: "rgba(78, 205, 196, 0.1)",
        fill: true,
        tension: 0.4,
        borderDash: [5, 5]
      },
      {
        label: "Target",
        data: Array(mockTrajectoryData.cholesterol.months.length).fill(mockTrajectoryData.cholesterol.target),
        borderColor: "#FF6B6B",
        borderDash: [10, 5],
        fill: false,
        pointRadius: 0
      }
    ]
  };

  const healthScoreData = {
    labels: mockLongTermTrends.healthScore.months,
    datasets: [
      {
        label: "Health Score",
        data: mockLongTermTrends.healthScore.values,
        borderColor: "#00B9ED",
        backgroundColor: "rgba(0, 185, 237, 0.1)",
        fill: true,
        tension: 0.4
      }
    ]
  };

  const activityConsistencyData = {
    labels: mockLongTermTrends.activityConsistency.months,
    datasets: [
      {
        label: "Activity Consistency (%)",
        data: mockLongTermTrends.activityConsistency.values,
        borderColor: "#4ECDC4",
        backgroundColor: "rgba(78, 205, 196, 0.1)",
        fill: true,
        tension: 0.4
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
      }
    },
    scales: {
      y: {
        beginAtZero: false
      }
    }
  };

  return (
    <Layout>
      <div className="container-fluid py-4 px-4">
        <div className="row">
          <div className="col-12">
            <h2 className={`mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
              Advanced Analytics Dashboard
            </h2>
            <p className={`mb-4 ${theme === "dark" ? "text-light" : "text-muted"}`}>
              12-month health trajectory modeling and intervention effectiveness predictions
            </p>
          </div>
        </div>

        {/* 12-Month Trajectory */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  12-Month Cholesterol Trajectory Modeling
                </h5>
                <div style={{ height: "400px" }}>
                  <Line data={trajectoryData} options={chartOptions} />
                </div>
                <div className="mt-3">
                  <div className="row">
                    <div className="col-md-3">
                      <div className={`text-center p-3 ${theme === "dark" ? "bg-secondary" : "bg-light"} rounded`}>
                        <h6 className={theme === "dark" ? "text-white" : "text-dark"}>Current</h6>
                        <h4 style={{ color: "#00B9ED" }}>
                          {mockTrajectoryData.cholesterol.current[0]} mg/dL
                        </h4>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className={`text-center p-3 ${theme === "dark" ? "bg-secondary" : "bg-light"} rounded`}>
                        <h6 className={theme === "dark" ? "text-white" : "text-dark"}>6 Months</h6>
                        <h4 style={{ color: "#4ECDC4" }}>
                          {mockTrajectoryData.cholesterol.predicted[5]} mg/dL
                        </h4>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className={`text-center p-3 ${theme === "dark" ? "bg-secondary" : "bg-light"} rounded`}>
                        <h6 className={theme === "dark" ? "text-white" : "text-dark"}>12 Months</h6>
                        <h4 style={{ color: "#95E1D3" }}>
                          {mockTrajectoryData.cholesterol.predicted[11]} mg/dL
                        </h4>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className={`text-center p-3 ${theme === "dark" ? "bg-secondary" : "bg-light"} rounded`}>
                        <h6 className={theme === "dark" ? "text-white" : "text-dark"}>Target</h6>
                        <h4 style={{ color: "#FF6B6B" }}>
                          {mockTrajectoryData.cholesterol.target} mg/dL
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Intervention Effectiveness */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Intervention Effectiveness Predictions
                </h5>
                <div className="row">
                  {mockInterventionEffectiveness.map((intervention, idx) => (
                    <div key={idx} className="col-md-6 mb-3">
                      <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <h6 className="card-title" style={{ color: "#00B9ED" }}>
                              {intervention.intervention}
                            </h6>
                            <span className={`badge ${
                              intervention.effectiveness > 0.8 ? "bg-success" :
                              intervention.effectiveness > 0.7 ? "bg-warning" :
                              "bg-info"
                            }`}>
                              {(intervention.effectiveness * 100).toFixed(0)}%
                            </span>
                          </div>
                          <div className="mb-3">
                            <div className="d-flex justify-content-between mb-2">
                              <span className={theme === "dark" ? "text-light" : "text-dark"}>
                                Effectiveness
                              </span>
                              <span className={theme === "dark" ? "text-light" : "text-dark"}>
                                {intervention.impact}
                              </span>
                            </div>
                            <div className="progress" style={{ height: "20px" }}>
                              <div
                                className="progress-bar"
                                role="progressbar"
                                style={{
                                  width: `${intervention.effectiveness * 100}%`,
                                  backgroundColor: "#00B9ED"
                                }}
                              >
                                {(intervention.effectiveness * 100).toFixed(0)}%
                              </div>
                            </div>
                          </div>
                          <div className="mb-2">
                            <strong className={theme === "dark" ? "text-white" : "text-dark"}>
                              Health Metrics Impacted:
                            </strong>
                            <div className="mt-2">
                              {intervention.metrics.map((metric, mIdx) => (
                                <span key={mIdx} className="badge bg-info me-2 mb-2">
                                  {metric}
                                </span>
                              ))}
                            </div>
                          </div>
                          <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                            Expected timeframe: {intervention.timeframe}
                          </small>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Long-term Trends */}
        <div className="row mb-4">
          <div className="col-md-6 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm h-100`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Health Score Trend
                </h5>
                <div style={{ height: "300px" }}>
                  <Line data={healthScoreData} options={chartOptions} />
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm h-100`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Activity Consistency Trend
                </h5>
                <div style={{ height: "300px" }}>
                  <Line data={activityConsistencyData} options={chartOptions} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prevention Strategies */}
        <div className="row">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Personalized Prevention Strategies
                </h5>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                      <div className="card-body">
                        <h6 className="card-title" style={{ color: "#00B9ED" }}>
                          Short-term (0-3 months)
                        </h6>
                        <ul className={theme === "dark" ? "text-light" : "text-muted"}>
                          <li>Maintain current activity level</li>
                          <li>Focus on consistency over intensity</li>
                          <li>Monitor health metrics monthly</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                      <div className="card-body">
                        <h6 className="card-title" style={{ color: "#00B9ED" }}>
                          Long-term (6-12 months)
                        </h6>
                        <ul className={theme === "dark" ? "text-light" : "text-muted"}>
                          <li>Gradually increase activity intensity</li>
                          <li>Add variety to prevent plateau</li>
                          <li>Continue quarterly health monitoring</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdvancedAnalytics;

