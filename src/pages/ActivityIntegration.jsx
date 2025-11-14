import React, { useState } from "react";
import Layout from "../components/layout/Layout";
import { useTheme } from "../context/ThemeContext";

const ActivityIntegration = () => {
  const { theme } = useTheme();
  const [connectedDevices, setConnectedDevices] = useState([
    { id: 1, name: "Apple Watch", type: "wearable", connected: true, lastSync: "2 hours ago" },
    { id: 2, name: "Fitbit Charge 5", type: "wearable", connected: false, lastSync: "Never" },
    { id: 3, name: "Garmin Forerunner", type: "wearable", connected: false, lastSync: "Never" }
  ]);

  const [connectedPlatforms, setConnectedPlatforms] = useState([
    { id: 1, name: "Strava", type: "fitness", connected: true, lastSync: "1 hour ago" },
    { id: 2, name: "MyFitnessPal", type: "nutrition", connected: false, lastSync: "Never" },
    { id: 3, name: "Apple Fitness+", type: "fitness", connected: false, lastSync: "Never" }
  ]);

  const toggleConnection = (id, type) => {
    if (type === "wearable") {
      setConnectedDevices(devices =>
        devices.map(device =>
          device.id === id ? { ...device, connected: !device.connected } : device
        )
      );
    } else {
      setConnectedPlatforms(platforms =>
        platforms.map(platform =>
          platform.id === id ? { ...platform, connected: !platform.connected } : platform
        )
      );
    }
  };

  return (
    <Layout>
      <div className="container-fluid py-4 px-4">
        <div className="row">
          <div className="col-12">
            <h2 className={`mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
              Activity Integration Settings
            </h2>
            <p className={`mb-4 ${theme === "dark" ? "text-light" : "text-muted"}`}>
              Connect your wearable devices and fitness platforms to automatically sync activity data
            </p>
          </div>
        </div>

        {/* Wearable Devices */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  <i className="bi bi-smartwatch me-2" style={{ color: "#00B9ED" }}></i>
                  Wearable Devices
                </h5>
                <div className="row">
                  {connectedDevices.map((device) => (
                    <div key={device.id} className="col-md-4 mb-3">
                      <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                              <h6 className="card-title" style={{ color: "#00B9ED" }}>
                                {device.name}
                              </h6>
                              <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                                {device.type}
                              </small>
                            </div>
                            <span className={`badge ${device.connected ? "bg-success" : "bg-secondary"}`}>
                              {device.connected ? "Connected" : "Disconnected"}
                            </span>
                          </div>
                          <div className="mb-3">
                            <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                              <strong>Last Sync:</strong> {device.lastSync}
                            </small>
                          </div>
                          <button
                            className={`btn w-100 ${
                              device.connected ? "btn-outline-danger" : "btn-primary"
                            }`}
                            onClick={() => toggleConnection(device.id, "wearable")}
                            style={
                              !device.connected
                                ? { backgroundColor: "#00B9ED", borderColor: "#00B9ED", color: "white" }
                                : {}
                            }
                          >
                            {device.connected ? "Disconnect" : "Connect"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fitness Platforms */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  <i className="bi bi-cloud-arrow-up me-2" style={{ color: "#00B9ED" }}></i>
                  Fitness Platforms
                </h5>
                <div className="row">
                  {connectedPlatforms.map((platform) => (
                    <div key={platform.id} className="col-md-4 mb-3">
                      <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                              <h6 className="card-title" style={{ color: "#00B9ED" }}>
                                {platform.name}
                              </h6>
                              <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                                {platform.type}
                              </small>
                            </div>
                            <span className={`badge ${platform.connected ? "bg-success" : "bg-secondary"}`}>
                              {platform.connected ? "Connected" : "Disconnected"}
                            </span>
                          </div>
                          <div className="mb-3">
                            <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                              <strong>Last Sync:</strong> {platform.lastSync}
                            </small>
                          </div>
                          <button
                            className={`btn w-100 ${
                              platform.connected ? "btn-outline-danger" : "btn-primary"
                            }`}
                            onClick={() => toggleConnection(platform.id, "platform")}
                            style={
                              !platform.connected
                                ? { backgroundColor: "#00B9ED", borderColor: "#00B9ED", color: "white" }
                                : {}
                            }
                          >
                            {platform.connected ? "Disconnect" : "Connect"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sync Settings */}
        <div className="row">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Sync Settings
                </h5>
                <div className="form-check form-switch mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="autoSync"
                    defaultChecked
                  />
                  <label className={`form-check-label ${theme === "dark" ? "text-white" : "text-dark"}`} htmlFor="autoSync">
                    Automatic sync (every hour)
                  </label>
                </div>
                <div className="form-check form-switch mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="backgroundSync"
                    defaultChecked
                  />
                  <label className={`form-check-label ${theme === "dark" ? "text-white" : "text-dark"}`} htmlFor="backgroundSync">
                    Background sync enabled
                  </label>
                </div>
                <div className="form-check form-switch mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="notifications"
                  />
                  <label className={`form-check-label ${theme === "dark" ? "text-white" : "text-dark"}`} htmlFor="notifications">
                    Sync notifications
                  </label>
                </div>
                <button
                  className="btn mt-3"
                  style={{
                    backgroundColor: "#00B9ED",
                    color: "white",
                    borderRadius: "20px"
                  }}
                >
                  <i className="bi bi-arrow-clockwise me-2"></i>Sync Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ActivityIntegration;

