import React from "react";
import Layout from "../components/layout/Layout";
import { mockAppointmentSummary, mockMedications, mockMedicationInteractions, mockLabRecommendations } from "../data/mockClinicalData";
import { useTheme } from "../context/ThemeContext";

const ClinicalDecisionSupport = () => {
  const { theme } = useTheme();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  };

  return (
    <Layout>
      <div className="container-fluid py-4 px-4">
        <div className="row">
          <div className="col-12">
            <h2 className={`mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
              Clinical Decision Support
            </h2>
            <p className={`mb-4 ${theme === "dark" ? "text-light" : "text-muted"}`}>
              Pre-appointment summaries, medication interactions, and lab test recommendations
            </p>
          </div>
        </div>

        {/* Appointment Summary */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-4">
                  <div>
                    <h5 className={`card-title mb-2 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                      Pre-Appointment Health Summary
                    </h5>
                    <p className={`mb-0 ${theme === "dark" ? "text-light" : "text-muted"}`}>
                      <strong>Provider:</strong> {mockAppointmentSummary.provider}
                      <br />
                      <strong>Appointment Date:</strong> {formatDate(mockAppointmentSummary.appointmentDate)}
                    </p>
                  </div>
                  <button
                    className="btn"
                    style={{
                      backgroundColor: "#00B9ED",
                      color: "white",
                      borderRadius: "20px"
                    }}
                  >
                    <i className="bi bi-download me-2"></i>Export PDF
                  </button>
                </div>

                <div className="mb-4">
                  <h6 className={theme === "dark" ? "text-white" : "text-dark"}>
                    Chief Complaint
                  </h6>
                  <p className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                    {mockAppointmentSummary.summary.chiefComplaint}
                  </p>
                </div>

                <div className="mb-4">
                  <h6 className={theme === "dark" ? "text-white" : "text-dark"}>
                    Recent Lab Results
                  </h6>
                  <div className="table-responsive">
                    <table className={`table ${theme === "dark" ? "table-dark" : ""}`}>
                      <thead>
                        <tr>
                          <th>Test</th>
                          <th>Value</th>
                          <th>Status</th>
                          <th>Trend</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockAppointmentSummary.summary.recentLabResults.map((result, idx) => (
                          <tr key={idx}>
                            <td>{result.test}</td>
                            <td><strong>{result.value}</strong></td>
                            <td>
                              <span className={`badge ${
                                result.status === "Normal" ? "bg-success" :
                                result.status.includes("High") ? "bg-warning" :
                                "bg-info"
                              }`}>
                                {result.status}
                              </span>
                            </td>
                            <td>
                              <small className="text-success">{result.trend}</small>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mb-4">
                  <h6 className={theme === "dark" ? "text-white" : "text-dark"}>
                    Activity Summary ({mockAppointmentSummary.summary.activitySummary.period})
                  </h6>
                  <ul className={theme === "dark" ? "text-light" : "text-muted"}>
                    {mockAppointmentSummary.summary.activitySummary.activities.map((activity, idx) => (
                      <li key={idx}>{activity}</li>
                    ))}
                  </ul>
                  <div className={`alert alert-success mt-2 ${theme === "dark" ? "bg-secondary" : ""}`}>
                    <small>{mockAppointmentSummary.summary.activitySummary.impact}</small>
                  </div>
                </div>

                <div className="mb-4">
                  <h6 className={theme === "dark" ? "text-white" : "text-dark"}>
                    Current Medications
                  </h6>
                  <div className="table-responsive">
                    <table className={`table ${theme === "dark" ? "table-dark" : ""}`}>
                      <thead>
                        <tr>
                          <th>Medication</th>
                          <th>Dosage</th>
                          <th>Frequency</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockAppointmentSummary.summary.medications.map((med, idx) => (
                          <tr key={idx}>
                            <td>{med.name}</td>
                            <td>{med.dosage}</td>
                            <td>{med.frequency}</td>
                            <td>
                              <span className="badge bg-success">{med.status}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h6 className={theme === "dark" ? "text-white" : "text-dark"}>
                    Recommendations
                  </h6>
                  <ul className={theme === "dark" ? "text-light" : "text-muted"}>
                    {mockAppointmentSummary.summary.recommendations.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Medication Interactions */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  <i className="bi bi-exclamation-triangle me-2" style={{ color: "#00B9ED" }}></i>
                  Medication Interaction Checker
                </h5>
                <div className="mb-3">
                  <h6 className={theme === "dark" ? "text-white" : "text-dark"}>
                    Current Medications
                  </h6>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {mockMedications.map((med, idx) => (
                      <span key={idx} className="badge bg-primary">
                        {med.name} {med.dosage}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="list-group">
                  {mockMedicationInteractions.map((interaction, idx) => (
                    <div key={idx} className={`list-group-item ${theme === "dark" ? "bg-dark border-secondary" : ""}`}>
                      <div className="d-flex w-100 justify-content-between mb-2">
                        <h6 className="mb-1" style={{ color: "#00B9ED" }}>
                          {interaction.medication1} + {interaction.medication2}
                        </h6>
                        <span className={`badge ${
                          interaction.severity === "high" ? "bg-danger" :
                          interaction.severity === "moderate" ? "bg-warning" :
                          "bg-info"
                        }`}>
                          {interaction.severity}
                        </span>
                      </div>
                      <p className={`mb-2 ${theme === "dark" ? "text-light" : "text-muted"}`}>
                        {interaction.description}
                      </p>
                      <div className={`alert alert-warning mb-0 ${theme === "dark" ? "bg-secondary" : ""}`}>
                        <small><strong>Recommendation:</strong> {interaction.recommendation}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lab Test Recommendations */}
        <div className="row">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  <i className="bi bi-clipboard-check me-2" style={{ color: "#00B9ED" }}></i>
                  Recommended Lab Tests
                </h5>
                <div className="row">
                  {mockLabRecommendations.map((test, idx) => (
                    <div key={idx} className="col-md-4 mb-3">
                      <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h6 className="card-title" style={{ color: "#00B9ED" }}>
                              {test.test}
                            </h6>
                            <span className={`badge ${
                              test.priority === "high" ? "bg-danger" :
                              test.priority === "medium" ? "bg-warning" :
                              "bg-info"
                            }`}>
                              {test.priority}
                            </span>
                          </div>
                          <p className={`small mb-2 ${theme === "dark" ? "text-light" : "text-muted"}`}>
                            {test.reason}
                          </p>
                          <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                            <strong>Frequency:</strong> {test.frequency}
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
      </div>
    </Layout>
  );
};

export default ClinicalDecisionSupport;

