import React from "react";
import Layout from "../components/layout/Layout";
import { mockRiskFactors, mockRiskScores, mockPreventionPlans } from "../data/mockRiskData";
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

const AdvancedRiskModeling = () => {
  const { theme } = useTheme();

  const riskScoreData = {
    labels: ["Cardiovascular", "Diabetes", "Overall"],
    datasets: [
      {
        label: "Risk Score",
        data: [
          mockRiskScores.cardiovascular.current * 100,
          mockRiskScores.diabetes.current * 100,
          mockRiskScores.overall.score * 100
        ],
        backgroundColor: ["#FF6B6B", "#4ECDC4", "#00B9ED"]
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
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
      <div className="container-fluid py-4 px-4">
        <div className="row">
          <div className="col-12">
            <h2 className={`mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
              Advanced Risk Modeling
            </h2>
            <p className={`mb-4 ${theme === "dark" ? "text-light" : "text-muted"}`}>
              Multi-factor health risk assessment based on your health data and activity patterns
            </p>
          </div>
        </div>

        {/* Risk Score Overview */}
        <div className="row mb-4">
          <div className="col-md-4 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body text-center">
                <h6 className={`card-title ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Cardiovascular Risk
                </h6>
                <h2 style={{ color: "#FF6B6B" }}>
                  {(mockRiskScores.cardiovascular.current * 100).toFixed(0)}%
                </h2>
                <span className={`badge ${
                  mockRiskScores.cardiovascular.level === "Low" ? "bg-success" :
                  mockRiskScores.cardiovascular.level === "Moderate" ? "bg-warning" :
                  "bg-danger"
                }`}>
                  {mockRiskScores.cardiovascular.level}
                </span>
                <div className="mt-2">
                  <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                    Trend: <span className="text-success">{mockRiskScores.cardiovascular.trend}</span>
                  </small>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body text-center">
                <h6 className={`card-title ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Diabetes Risk
                </h6>
                <h2 style={{ color: "#4ECDC4" }}>
                  {(mockRiskScores.diabetes.current * 100).toFixed(0)}%
                </h2>
                <span className={`badge ${
                  mockRiskScores.diabetes.level === "Low" ? "bg-success" :
                  mockRiskScores.diabetes.level === "Moderate" ? "bg-warning" :
                  "bg-danger"
                }`}>
                  {mockRiskScores.diabetes.level}
                </span>
                <div className="mt-2">
                  <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                    Trend: <span className="text-info">{mockRiskScores.diabetes.trend}</span>
                  </small>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body text-center">
                <h6 className={`card-title ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Overall Risk
                </h6>
                <h2 style={{ color: "#00B9ED" }}>
                  {(mockRiskScores.overall.score * 100).toFixed(0)}%
                </h2>
                <span className={`badge ${
                  mockRiskScores.overall.level.includes("Low") ? "bg-success" :
                  mockRiskScores.overall.level.includes("Moderate") ? "bg-warning" :
                  "bg-danger"
                }`}>
                  {mockRiskScores.overall.level}
                </span>
                <div className="mt-2">
                  <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                    Trend: <span className="text-success">{mockRiskScores.overall.trend}</span>
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Score Chart */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Risk Score Visualization
                </h5>
                <div style={{ height: "300px" }}>
                  <Bar data={riskScoreData} options={chartOptions} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Factors */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Risk Factor Analysis
                </h5>
                <div className="row">
                  {mockRiskFactors.map((factor, idx) => (
                    <div key={idx} className="col-md-6 mb-3">
                      <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <div>
                              <h6 className="card-title mb-1" style={{ color: "#00B9ED" }}>
                                {factor.factor}
                              </h6>
                              <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                                {factor.category}
                              </small>
                            </div>
                            <span className={`badge ${
                              factor.impact === "positive" ? "bg-success" :
                              factor.impact === "moderate" ? "bg-warning" :
                              factor.impact === "low" ? "bg-info" :
                              "bg-danger"
                            }`}>
                              {factor.impact}
                            </span>
                          </div>
                          <p className={`small mb-2 ${theme === "dark" ? "text-light" : "text-muted"}`}>
                            {factor.description}
                          </p>
                          <div className="progress" style={{ height: "8px" }}>
                            <div
                              className={`progress-bar ${
                                factor.impact === "positive" ? "bg-success" :
                                factor.impact === "moderate" ? "bg-warning" :
                                "bg-danger"
                              }`}
                              role="progressbar"
                              style={{
                                width: `${Math.abs(factor.score) * 100}%`
                              }}
                            />
                          </div>
                          <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                            Impact Score: {(factor.score * 100).toFixed(0)}%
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

        {/* Prevention Plans */}
        <div className="row">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Prevention Strategies
                </h5>
                {mockPreventionPlans.map((plan, idx) => (
                  <div key={idx} className={`card mb-3 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h6 className="card-title" style={{ color: "#00B9ED" }}>
                            {plan.risk}
                          </h6>
                          <p className={`mb-0 ${theme === "dark" ? "text-light" : "text-muted"}`}>
                            {plan.expectedOutcome}
                          </p>
                        </div>
                      </div>
                      <div className="row">
                        {plan.actions.map((action, actionIdx) => (
                          <div key={actionIdx} className="col-md-4 mb-2">
                            <div className={`p-3 ${theme === "dark" ? "bg-dark" : "bg-white"} rounded border`}>
                              <div className="d-flex justify-content-between mb-2">
                                <strong className={theme === "dark" ? "text-white" : "text-dark"}>
                                  {action.action}
                                </strong>
                                <span className={`badge ${
                                  action.impact === "high" ? "bg-success" :
                                  action.impact === "medium" ? "bg-warning" :
                                  "bg-info"
                                }`}>
                                  {action.impact}
                                </span>
                              </div>
                              <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                                Timeframe: {action.timeframe}
                              </small>
                            </div>
                          </div>
                        ))}
                      </div>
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

export default AdvancedRiskModeling;

