import React, { useState } from "react";
import Layout from "../components/layout/Layout";
import { mockHealthReports, mockVoiceQueries } from "../data/mockInsights";
import { useTheme } from "../context/ThemeContext";

const NaturalLanguageHealthInsights = () => {
  const { theme } = useTheme();
  const [selectedReport, setSelectedReport] = useState(0);
  const [queryInput, setQueryInput] = useState("");

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const handleQuery = (e) => {
    e.preventDefault();
    if (queryInput.trim()) {
      // Mock query handling
      setQueryInput("");
    }
  };

  return (
    <Layout>
      <div className="container-fluid py-4 px-4">
        <div className="row">
          <div className="col-12">
            <h2 className={`mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
              Natural Language Health Insights
            </h2>
            <p className={`mb-4 ${theme === "dark" ? "text-light" : "text-muted"}`}>
              Conversational health reports and insights powered by AI
            </p>
          </div>
        </div>

        {/* Voice Query Interface */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-3 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  <i className="bi bi-mic me-2" style={{ color: "#00B9ED" }}></i>
                  Ask Your Health Questions
                </h5>
                <form onSubmit={handleQuery}>
                  <div className="input-group mb-3">
                    <input
                      type="text"
                      className={`form-control ${theme === "dark" ? "bg-secondary text-white" : ""}`}
                      placeholder="Ask: 'What's my cholesterol trend?' or 'How effective is my running routine?'"
                      value={queryInput}
                      onChange={(e) => setQueryInput(e.target.value)}
                      style={{ borderRadius: "20px 0 0 20px" }}
                    />
                    <button
                      className="btn text-white"
                      type="submit"
                      style={{
                        backgroundColor: "#00B9ED",
                        borderRadius: "0 20px 20px 0"
                      }}
                    >
                      <i className="bi bi-send me-2"></i>Ask
                    </button>
                    <button
                      className="btn btn-outline-secondary"
                      type="button"
                      style={{ borderRadius: "0" }}
                    >
                      <i className="bi bi-mic"></i>
                    </button>
                  </div>
                </form>
                <div className="d-flex flex-wrap gap-2">
                  <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                    <strong>Quick queries:</strong>
                  </small>
                  {mockVoiceQueries.map((query, idx) => (
                    <button
                      key={idx}
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setQueryInput(query)}
                      style={{ borderRadius: "15px" }}
                    >
                      {query}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Health Reports */}
        <div className="row mb-4">
          <div className="col-md-4 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm h-100`}>
              <div className="card-body">
                <h5 className={`card-title mb-3 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Generated Reports
                </h5>
                <div className="list-group">
                  {mockHealthReports.map((report, idx) => (
                    <button
                      key={idx}
                      className={`list-group-item list-group-item-action ${
                        selectedReport === idx ? "active" : ""
                      } ${theme === "dark" ? "bg-dark border-secondary" : ""}`}
                      onClick={() => setSelectedReport(idx)}
                    >
                      <div className="d-flex w-100 justify-content-between">
                        <h6 className="mb-1">{report.title}</h6>
                        <small>{formatDate(report.date)}</small>
                      </div>
                      <small>{report.insights.length} insights</small>
                    </button>
                  ))}
                </div>
                <button
                  className="btn w-100 mt-3"
                  style={{
                    backgroundColor: "#00B9ED",
                    color: "white",
                    borderRadius: "20px"
                  }}
                >
                  <i className="bi bi-plus-circle me-2"></i>Generate New Report
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-8 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm h-100`}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-4">
                  <div>
                    <h5 className={`card-title mb-2 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                      {mockHealthReports[selectedReport].title}
                    </h5>
                    <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                      Generated on {formatDate(mockHealthReports[selectedReport].date)}
                    </small>
                  </div>
                  <button
                    className="btn btn-sm"
                    style={{
                      backgroundColor: "#00B9ED",
                      color: "white",
                      borderRadius: "15px"
                    }}
                  >
                    <i className="bi bi-download me-2"></i>Export
                  </button>
                </div>
                {mockHealthReports[selectedReport].insights.map((insight, idx) => (
                  <div key={idx} className="mb-4">
                    <h6 className="mb-2" style={{ color: "#00B9ED" }}>
                      {insight.category}
                    </h6>
                    <p className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                      {insight.summary}
                    </p>
                    {insight.details && (
                      <div className={`alert alert-info ${theme === "dark" ? "bg-secondary" : ""}`}>
                        <small>{insight.details}</small>
                      </div>
                    )}
                  </div>
                ))}
                {mockHealthReports[selectedReport].recommendations && (
                  <div className="mt-4">
                    <h6 className="mb-3" style={{ color: "#00B9ED" }}>
                      Recommendations
                    </h6>
                    <ul className={theme === "dark" ? "text-light" : "text-muted"}>
                      {mockHealthReports[selectedReport].recommendations.map((rec, idx) => (
                        <li key={idx}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Report Generation Options */}
        <div className="row">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Report Generation Options
                </h5>
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                      <div className="card-body text-center">
                        <i className="bi bi-calendar-week" style={{ fontSize: "3rem", color: "#00B9ED" }}></i>
                        <h6 className="card-title mt-3" style={{ color: "#00B9ED" }}>
                          Weekly Summary
                        </h6>
                        <p className={`small ${theme === "dark" ? "text-light" : "text-muted"}`}>
                          Get a comprehensive weekly health summary
                        </p>
                        <button
                          className="btn btn-sm"
                          style={{
                            backgroundColor: "#00B9ED",
                            color: "white",
                            borderRadius: "15px"
                          }}
                        >
                          Generate
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                      <div className="card-body text-center">
                        <i className="bi bi-graph-up" style={{ fontSize: "3rem", color: "#00B9ED" }}></i>
                        <h6 className="card-title mt-3" style={{ color: "#00B9ED" }}>
                          Trend Analysis
                        </h6>
                        <p className={`small ${theme === "dark" ? "text-light" : "text-muted"}`}>
                          Analyze health trends over time
                        </p>
                        <button
                          className="btn btn-sm"
                          style={{
                            backgroundColor: "#00B9ED",
                            color: "white",
                            borderRadius: "15px"
                          }}
                        >
                          Generate
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                      <div className="card-body text-center">
                        <i className="bi bi-file-earmark-medical" style={{ fontSize: "3rem", color: "#00B9ED" }}></i>
                        <h6 className="card-title mt-3" style={{ color: "#00B9ED" }}>
                          Pre-Appointment Report
                        </h6>
                        <p className={`small ${theme === "dark" ? "text-light" : "text-muted"}`}>
                          Prepare for your next doctor visit
                        </p>
                        <button
                          className="btn btn-sm"
                          style={{
                            backgroundColor: "#00B9ED",
                            color: "white",
                            borderRadius: "15px"
                          }}
                        >
                          Generate
                        </button>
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

export default NaturalLanguageHealthInsights;

