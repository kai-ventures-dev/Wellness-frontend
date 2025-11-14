import React from "react";
import Layout from "../components/layout/Layout";
import { mockActivities } from "../data/mockActivities";
import { useTheme } from "../context/ThemeContext";

const MultiSourceActivityDashboard = () => {
  const { theme } = useTheme();

  const activitiesBySource = {
    "Apple Watch": mockActivities.filter((_, idx) => idx % 3 === 0),
    "Strava": mockActivities.filter((_, idx) => idx % 3 === 1),
    "Manual Entry": mockActivities.filter((_, idx) => idx % 3 === 2)
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  };

  const totalCalories = mockActivities.reduce((sum, activity) => sum + (activity.calories || 0), 0);
  const totalDuration = mockActivities.reduce((sum, activity) => sum + (activity.duration || 0), 0);

  return (
    <Layout>
      <div className="container-fluid py-4 px-4">
        <div className="row">
          <div className="col-12">
            <h2 className={`mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
              Multi-Source Activity Dashboard
            </h2>
            <p className={`mb-4 ${theme === "dark" ? "text-light" : "text-muted"}`}>
              Unified view of all your activity data from multiple sources
            </p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="row mb-4">
          <div className="col-md-4 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body text-center">
                <h6 className={`card-title ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Total Activities
                </h6>
                <h2 style={{ color: "#00B9ED" }}>{mockActivities.length}</h2>
                <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                  This week
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body text-center">
                <h6 className={`card-title ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Total Calories
                </h6>
                <h2 style={{ color: "#4ECDC4" }}>{totalCalories}</h2>
                <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                  kcal burned
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body text-center">
                <h6 className={`card-title ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Total Duration
                </h6>
                <h2 style={{ color: "#95E1D3" }}>{totalDuration}</h2>
                <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                  minutes
                </small>
              </div>
            </div>
          </div>
        </div>

        {/* Activities by Source */}
        {Object.entries(activitiesBySource).map(([source, activities]) => (
          <div key={source} className="row mb-4">
            <div className="col-12">
              <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className={`card-title mb-0 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                      <i className="bi bi-sourceforge me-2" style={{ color: "#00B9ED" }}></i>
                      {source}
                    </h5>
                    <span className="badge bg-info">{activities.length} activities</span>
                  </div>
                  <div className="table-responsive">
                    <table className={`table ${theme === "dark" ? "table-dark" : ""} mb-0`}>
                      <thead>
                        <tr>
                          <th>Activity</th>
                          <th>Duration</th>
                          <th>Calories</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activities.map((activity) => (
                          <tr key={activity.id}>
                            <td>
                              <strong>{activity.type}</strong>
                              <br />
                              <small className="text-muted">{activity.description}</small>
                            </td>
                            <td>{activity.duration} min</td>
                            <td>{activity.calories} kcal</td>
                            <td>{formatDate(activity.date)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Unified Activity Story */}
        <div className="row">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  <i className="bi bi-journal-text me-2" style={{ color: "#00B9ED" }}></i>
                  Complete Activity Story
                </h5>
                <div className="timeline">
                  {mockActivities.slice(0, 10).map((activity, idx) => (
                    <div key={idx} className="d-flex mb-3">
                      <div className="me-3">
                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center"
                          style={{
                            width: "40px",
                            height: "40px",
                            backgroundColor: "#00B9ED",
                            color: "white"
                          }}
                        >
                          <i className="bi bi-activity"></i>
                        </div>
                      </div>
                      <div className="flex-grow-1">
                        <div className="d-flex justify-content-between">
                          <strong className={theme === "dark" ? "text-white" : "text-dark"}>
                            {activity.type}
                          </strong>
                          <small className="text-muted">
                            {formatDate(activity.date)}
                          </small>
                        </div>
                        <p className={`mb-1 ${theme === "dark" ? "text-light" : "text-muted"}`}>
                          {activity.description}
                        </p>
                        <div className="d-flex gap-3">
                          <small className="text-muted">
                            <i className="bi bi-clock me-1"></i>
                            {activity.duration} min
                          </small>
                          <small className="text-muted">
                            <i className="bi bi-fire me-1"></i>
                            {activity.calories} kcal
                          </small>
                          {activity.distance && (
                            <small className="text-muted">
                              <i className="bi bi-geo-alt me-1"></i>
                              {activity.distance} km
                            </small>
                          )}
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

export default MultiSourceActivityDashboard;

