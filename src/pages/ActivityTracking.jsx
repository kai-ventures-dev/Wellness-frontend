import React, { useState } from "react";
import Layout from "../components/layout/Layout";
import { mockActivities, quickActivityTypes, activitySuggestions } from "../data/mockActivities";
import { useTheme } from "../context/ThemeContext";

const ActivityTracking = () => {
  const { theme } = useTheme();
  const [activities] = useState(mockActivities);
  const [inputValue, setInputValue] = useState("");
  const [recentActivities, setRecentActivities] = useState(activities.slice(0, 5));

  const handleQuickActivity = (activityType) => {
    const newActivity = {
      id: Date.now(),
      type: activityType,
      description: `${activityType} session`,
      duration: 30,
      intensity: "moderate",
      date: new Date().toISOString(),
      calories: 250
    };
    setRecentActivities([newActivity, ...recentActivities].slice(0, 5));
    setInputValue("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      const newActivity = {
        id: Date.now(),
        type: "Custom",
        description: inputValue,
        duration: 30,
        intensity: "moderate",
        date: new Date().toISOString(),
        calories: 200
      };
      setRecentActivities([newActivity, ...recentActivities].slice(0, 5));
      setInputValue("");
    }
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

  const isDark = theme === "dark";

  return (
    <Layout>
      <div className="w-full py-4 px-4">
        <div className="w-full">
          <div className="w-full">
            <h2 className={`mb-4 text-2xl font-bold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
              Activity Tracking
            </h2>
            <p className={`mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              Log your activities naturally. Our AI will recognize and categorize them automatically.
            </p>
          </div>
        </div>

        {/* Natural Language Input */}
        <div className="w-full mb-4">
          <div className="w-full">
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
              <form onSubmit={handleSubmit}>
                <div className="flex">
                  <input
                    type="text"
                    className={`flex-1 px-4 py-2 rounded-l-full border border-r-0 ${
                      isDark 
                        ? "bg-[#343a40] text-gray-200 border-gray-600" 
                        : "bg-white text-gray-900 border-gray-300"
                    } focus:outline-none focus:ring-2 focus:ring-[#00B9ED]`}
                    placeholder="Describe your activity... (e.g., 'I went for a 30-minute run this morning')"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                  <button
                    className="px-6 py-2 bg-[#00B9ED] text-white rounded-r-full hover:bg-[#00a0d3] transition-colors font-medium"
                    type="submit"
                  >
                    <i className="bi bi-send mr-2"></i>Log Activity
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Quick Activity Buttons */}
        <div className="w-full mb-4">
          <div className="w-full">
            <h5 className={`mb-3 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
              Quick Log
            </h5>
            <div className="flex flex-wrap gap-2">
              {quickActivityTypes.map((activity, idx) => (
                <button
                  key={idx}
                  className={`px-4 py-2 rounded-full border-2 transition-colors ${
                    isDark 
                      ? "border-gray-600 text-gray-300 hover:bg-gray-800" 
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                  onClick={() => handleQuickActivity(activity.name)}
                  style={{
                    borderColor: activity.color,
                    color: activity.color
                  }}
                >
                  <i className={`bi ${activity.icon} mr-2`}></i>
                  {activity.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Activity Suggestions */}
        <div className="w-full mb-4">
          <div className="w-full">
            <h5 className={`mb-3 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
              Suggested Activities
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activitySuggestions.map((suggestion, idx) => (
                <div key={idx} className="h-full">
                  <div className={`h-full rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
                    <h6 className="text-lg font-semibold text-[#00B9ED] mb-2">
                      {suggestion.title}
                    </h6>
                    <p className={`text-sm mb-3 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      {suggestion.description}
                    </p>
                    <div className="flex justify-between items-center mt-3">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        isDark 
                          ? "bg-gray-700 text-gray-300" 
                          : "bg-gray-100 text-gray-800"
                      }`}>
                        {suggestion.duration} min
                      </span>
                      <button
                        className="px-4 py-1.5 bg-[#00B9ED] text-white rounded-full hover:bg-[#00a0d3] transition-colors text-sm font-medium"
                        onClick={() => handleQuickActivity(suggestion.type)}
                      >
                        Try It
                      </button>
                    </div>
                    <small className={`block mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      {suggestion.reason}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="w-full">
          <div className="w-full">
            <h5 className={`mb-3 text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
              Recent Activities
            </h5>
            <div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 overflow-hidden`}>
              <div className="overflow-x-auto">
                <table className={`w-full ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                  <thead className={isDark ? "bg-gray-800" : "bg-gray-50"}>
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Activity</th>
                      <th className="px-4 py-3 text-left font-semibold">Duration</th>
                      <th className="px-4 py-3 text-left font-semibold">Intensity</th>
                      <th className="px-4 py-3 text-left font-semibold">Calories</th>
                      <th className="px-4 py-3 text-left font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentActivities.map((activity) => (
                      <tr key={activity.id} className={`border-t ${isDark ? "border-gray-700" : "border-gray-200"}`}>
                        <td className="px-4 py-3">
                          <div className="font-semibold">{activity.type}</div>
                          <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                            {activity.description}
                          </div>
                        </td>
                        <td className="px-4 py-3">{activity.duration} min</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            activity.intensity === "high" ? "bg-red-100 text-red-800" :
                            activity.intensity === "moderate" ? "bg-yellow-100 text-yellow-800" :
                            "bg-blue-100 text-blue-800"
                          }`}>
                            {activity.intensity}
                          </span>
                        </td>
                        <td className="px-4 py-3">{activity.calories} kcal</td>
                        <td className="px-4 py-3">{formatDate(activity.date)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ActivityTracking;
