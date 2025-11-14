import React from "react";
import Layout from "../components/layout/Layout";
import { mockNutritionRecommendations, mockNutritionScores } from "../data/mockNutrition";
import { useTheme } from "../context/ThemeContext";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const PersonalizedNutrition = () => {
  const { theme } = useTheme();

  const nutritionScoreData = {
    labels: ["Protein", "Carbs", "Fat", "Fiber", "Vitamins"],
    datasets: [
      {
        data: [
          mockNutritionScores.protein,
          mockNutritionScores.carbs,
          mockNutritionScores.fat,
          mockNutritionScores.fiber,
          mockNutritionScores.vitamins
        ],
        backgroundColor: [
          "#00B9ED",
          "#4ECDC4",
          "#95E1D3",
          "#F38181",
          "#AA96DA"
        ]
      }
    ]
  };

  return (
    <Layout>
      <div className="container-fluid py-4 px-4">
        <div className="row">
          <div className="col-12">
            <h2 className={`mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
              Personalized Nutrition
            </h2>
            <p className={`mb-4 ${theme === "dark" ? "text-light" : "text-muted"}`}>
              Lab-based nutritional recommendations tailored to your health goals
            </p>
          </div>
        </div>

        {/* Nutrition Score Overview */}
        <div className="row mb-4">
          <div className="col-md-6 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm h-100`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Overall Nutrition Score
                </h5>
                <div className="text-center mb-4">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: "150px",
                      height: "150px",
                      background: `conic-gradient(#00B9ED 0% ${mockNutritionScores.overall}%, #e0e0e0 ${mockNutritionScores.overall}% 100%)`
                    }}
                  >
                    <div
                      className={`rounded-circle d-flex align-items-center justify-content-center ${
                        theme === "dark" ? "bg-dark" : "bg-white"
                      }`}
                      style={{ width: "120px", height: "120px" }}
                    >
                      <div>
                        <h2 className="mb-0" style={{ color: "#00B9ED" }}>
                          {mockNutritionScores.overall}
                        </h2>
                        <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                          / 100
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-3">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm h-100`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Nutrition Breakdown
                </h5>
                <div style={{ height: "250px" }}>
                  <Doughnut data={nutritionScoreData} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Goals */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Daily Nutrition Goals
                </h5>
                <div className="row">
                  {Object.entries(mockNutritionRecommendations.dailyGoals).map(([key, value]) => (
                    <div key={key} className="col-md-2 mb-3">
                      <div className={`text-center p-3 ${theme === "dark" ? "bg-secondary" : "bg-light"} rounded`}>
                        <h6 className={theme === "dark" ? "text-white" : "text-dark"}>
                          {key.charAt(0).toUpperCase() + key.slice(1)}
                        </h6>
                        <h4 style={{ color: "#00B9ED" }}>{value}</h4>
                        <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                          {key === "calories" ? "kcal" : key === "fiber" ? "g" : "g"}
                        </small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Meal Plan */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Recommended Meal Plan
                </h5>
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                      <div className="card-body">
                        <h6 className="card-title" style={{ color: "#00B9ED" }}>
                          Breakfast
                        </h6>
                        <h5 className={theme === "dark" ? "text-white" : "text-dark"}>
                          {mockNutritionRecommendations.mealPlan.breakfast.name}
                        </h5>
                        <div className="mt-3">
                          <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                            <strong>Calories:</strong> {mockNutritionRecommendations.mealPlan.breakfast.calories} kcal
                            <br />
                            <strong>Protein:</strong> {mockNutritionRecommendations.mealPlan.breakfast.protein}g
                            <br />
                            <strong>Carbs:</strong> {mockNutritionRecommendations.mealPlan.breakfast.carbs}g
                            <br />
                            <strong>Fat:</strong> {mockNutritionRecommendations.mealPlan.breakfast.fat}g
                          </small>
                        </div>
                        <div className={`alert alert-info mt-3 mb-0 ${theme === "dark" ? "bg-dark" : ""}`}>
                          <small>{mockNutritionRecommendations.mealPlan.breakfast.reason}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                      <div className="card-body">
                        <h6 className="card-title" style={{ color: "#00B9ED" }}>
                          Lunch
                        </h6>
                        <h5 className={theme === "dark" ? "text-white" : "text-dark"}>
                          {mockNutritionRecommendations.mealPlan.lunch.name}
                        </h5>
                        <div className="mt-3">
                          <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                            <strong>Calories:</strong> {mockNutritionRecommendations.mealPlan.lunch.calories} kcal
                            <br />
                            <strong>Protein:</strong> {mockNutritionRecommendations.mealPlan.lunch.protein}g
                            <br />
                            <strong>Carbs:</strong> {mockNutritionRecommendations.mealPlan.lunch.carbs}g
                            <br />
                            <strong>Fat:</strong> {mockNutritionRecommendations.mealPlan.lunch.fat}g
                          </small>
                        </div>
                        <div className={`alert alert-info mt-3 mb-0 ${theme === "dark" ? "bg-dark" : ""}`}>
                          <small>{mockNutritionRecommendations.mealPlan.lunch.reason}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                      <div className="card-body">
                        <h6 className="card-title" style={{ color: "#00B9ED" }}>
                          Dinner
                        </h6>
                        <h5 className={theme === "dark" ? "text-white" : "text-dark"}>
                          {mockNutritionRecommendations.mealPlan.dinner.name}
                        </h5>
                        <div className="mt-3">
                          <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                            <strong>Calories:</strong> {mockNutritionRecommendations.mealPlan.dinner.calories} kcal
                            <br />
                            <strong>Protein:</strong> {mockNutritionRecommendations.mealPlan.dinner.protein}g
                            <br />
                            <strong>Carbs:</strong> {mockNutritionRecommendations.mealPlan.dinner.carbs}g
                            <br />
                            <strong>Fat:</strong> {mockNutritionRecommendations.mealPlan.dinner.fat}g
                          </small>
                        </div>
                        <div className={`alert alert-info mt-3 mb-0 ${theme === "dark" ? "bg-dark" : ""}`}>
                          <small>{mockNutritionRecommendations.mealPlan.dinner.reason}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row mt-3">
                  {mockNutritionRecommendations.mealPlan.snacks.map((snack, idx) => (
                    <div key={idx} className="col-md-6 mb-2">
                      <div className={`p-3 ${theme === "dark" ? "bg-secondary" : "bg-light"} rounded`}>
                        <strong className={theme === "dark" ? "text-white" : "text-dark"}>
                          Snack: {snack.name}
                        </strong>
                        <br />
                        <small className={`${theme === "dark" ? "text-light" : "text-muted"}`}>
                          {snack.calories} kcal | {snack.protein}g protein
                          <br />
                          {snack.reason}
                        </small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supplement Recommendations */}
        <div className="row mb-4">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-4 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Supplement Recommendations
                </h5>
                <div className="row">
                  {mockNutritionRecommendations.supplements.map((supplement, idx) => (
                    <div key={idx} className="col-md-4 mb-3">
                      <div className={`card h-100 ${theme === "dark" ? "bg-secondary" : "bg-light"} border-0`}>
                        <div className="card-body">
                          <h6 className="card-title" style={{ color: "#00B9ED" }}>
                            {supplement.name}
                          </h6>
                          <div className="mb-2">
                            <span className="badge bg-info">{supplement.dosage}</span>
                          </div>
                          <p className={`small ${theme === "dark" ? "text-light" : "text-muted"}`}>
                            {supplement.reason}
                          </p>
                          <div className={`alert alert-success mb-2 ${theme === "dark" ? "bg-dark" : ""}`}>
                            <small><strong>Safety:</strong> {supplement.safety}</small>
                          </div>
                          <div className={`alert alert-info mb-0 ${theme === "dark" ? "bg-dark" : ""}`}>
                            <small><strong>Evidence:</strong> {supplement.evidence}</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dietary Restrictions */}
        <div className="row">
          <div className="col-12">
            <div className={`card ${theme === "dark" ? "bg-dark" : "bg-white"} border-0 shadow-sm`}>
              <div className="card-body">
                <h5 className={`card-title mb-3 ${theme === "dark" ? "text-white" : "text-dark"}`}>
                  Dietary Considerations
                </h5>
                <div className="list-group">
                  {mockNutritionRecommendations.restrictions.map((restriction, idx) => (
                    <div key={idx} className={`list-group-item ${theme === "dark" ? "bg-dark border-secondary" : ""}`}>
                      <div className="d-flex w-100 justify-content-between">
                        <h6 className="mb-1" style={{ color: "#00B9ED" }}>
                          {restriction.food}
                        </h6>
                        <span className="badge bg-warning">Limit</span>
                      </div>
                      <p className={`mb-0 ${theme === "dark" ? "text-light" : "text-muted"}`}>
                        {restriction.reason}
                      </p>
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

export default PersonalizedNutrition;

