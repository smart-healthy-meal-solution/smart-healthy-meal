import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
import "../styles/register.css";

const BIG_9_ALLERGENS = [
  "Milk",
  "Eggs",
  "Fish",
  "Crustacean shellfish",
  "Tree nuts",
  "Peanuts",
  "Wheat",
  "Soybeans",
  "Sesame",
];

export default function RegistrationPage() {
  const navigate = useNavigate();

  const [activityLevels, setActivityLevels] = useState([]);
  const [weightGoals, setWeightGoals] = useState([]);
  const [phoneNumber, setPhoneNumber] = useState("");
  
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [activityLevelId, setActivityLevelId] = useState("");
  const [weightGoalId, setWeightGoalId] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [allergies, setAllergies] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      // 1. Fetch Activity Levels from Supabase
      const { data: activityData, error: activityError } = await supabase
        .from("ActivityLevel")
        .select("*")
        .order("ActivityLevelID", { ascending: true });

      if (!activityError && activityData) {
        setActivityLevels(activityData);
        if (activityData.length > 0) {
          setActivityLevelId(String(activityData[0].ActivityLevelID));
        }
      }

      // 2. Fetch Weight Goals from Supabase
      const { data: goalData, error: goalError } = await supabase
        .from("WeightGoal")
        .select("*")
        .order("WeightGoalID", { ascending: true });

      if (!goalError && goalData) {
        setWeightGoals(goalData);
        if (goalData.length > 0) {
          setWeightGoalId(String(goalData[0].WeightGoalID));
        }
      }
    };

    fetchData();
  }, []);

  const handleAllergyToggle = (allergen) => {
    setAllergies((prev) =>
      prev.includes(allergen)
        ? prev.filter((item) => item !== allergen)
        : [...prev, allergen]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error("Session expired. Please log in again.");
      }

      // Save profile details using exact database column names matching your trigger schema
      const { error: dbError } = await supabase.from("Users").insert([
  {
    UserID: user.id, // Must match auth.users.id
    Username: user.user_metadata?.username || "",
    Email: user.email,
    PhoneNumber: phoneNumber,
    Admin: false,
    Weight: parseFloat(weight),
    Height: parseFloat(height),
    Age: parseInt(age, 10),
    Gender: gender,
    ActivityLevelID: parseInt(activityLevelId, 10),
    WeightGoalID: parseInt(weightGoalId, 10),
    StampBalance: 0,
    // Allergies: allergies,
  },
]);

      if (dbError) {
        throw dbError;
      }

      navigate("/profile");
    } catch (err) {
      setError(err.message || "Failed to save health profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reg-container">
      <div className="reg-card">
        <span className="reg-badge">Step 2 of 2 • Health Profile</span>
        <h2>Complete Your Profile</h2>
        <p className="reg-subtitle">
          Tell us about yourself so our AI Nutritionist can calculate your daily calories and filter allergens.
        </p>

        {error && <div className="reg-alert error">{error}</div>}

        <form onSubmit={handleSubmit} className="reg-form">
        <div className="form-group">
        {/* phone number */}
        <label htmlFor="phoneNumber">Phone Number</label>
          <input
            id="phoneNumber"
            type="tel"
            placeholder="e.g. 91234567"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />
      </div>
          {/* Age & Gender */}
          <div className="reg-row">
            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input
                id="age"
                type="number"
                min="12"
                max="120"
                placeholder="e.g. 21"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                required
              >
                <option value="" disabled>
                  Select gender
                </option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>

          {/* Weight & Height */}
          <div className="reg-row">
            <div className="form-group">
              <label htmlFor="weight">Weight (kg)</label>
              <input
                id="weight"
                type="number"
                step="0.1"
                min="20"
                max="300"
                placeholder="e.g. 65.5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="height">Height (cm)</label>
              <input
                id="height"
                type="number"
                step="0.1"
                min="100"
                max="250"
                placeholder="e.g. 172"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Activity Level Radio Buttons */}
          <div className="form-group">
            <label>Activity Level</label>
            <div className="radio-stack">
              {activityLevels.map((level) => (
                <label
                  key={level.ActivityLevelID}
                  className={`radio-card ${
                    String(activityLevelId) === String(level.ActivityLevelID) ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="activityLevel"
                    value={level.ActivityLevelID}
                    checked={String(activityLevelId) === String(level.ActivityLevelID)}
                    onChange={(e) => setActivityLevelId(e.target.value)}
                    required
                  />
                  <div className="radio-info">
                    <span className="radio-title">{level.LevelName}</span>
                    <span className="radio-desc">{level.Description}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Weight Goal Radio Buttons (Dynamic from WeightGoal table) */}
          <div className="form-group">
            <label>Weight Goal</label>
            <div className="radio-grid-3">
              {weightGoals.map((goal) => (
                <label
                  key={goal.WeightGoalID}
                  className={`radio-card ${
                    String(weightGoalId) === String(goal.WeightGoalID) ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="weightGoalId"
                    value={goal.WeightGoalID}
                    checked={String(weightGoalId) === String(goal.WeightGoalID)}
                    onChange={(e) => setWeightGoalId(e.target.value)}
                    required
                  />
                  <div className="radio-info">
                    <span className="radio-title">{goal.GoalName}</span>
                    <span className="radio-desc">
                      {goal.CalorieAdjustment > 0
                        ? `+${goal.CalorieAdjustment} kcal surplus`
                        : goal.CalorieAdjustment < 0
                        ? `${goal.CalorieAdjustment} kcal deficit`
                        : "Maintain current calories"}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Big 9 Allergies Checkboxes */}
          <div className="form-group">
            <label>Allergies (Big 9 — check all that apply)</label>
            <div className="checkbox-grid">
              {BIG_9_ALLERGENS.map((allergen) => {
                const isChecked = allergies.includes(allergen);
                return (
                  <label
                    key={allergen}
                    className={`checkbox-pill ${isChecked ? "checked" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleAllergyToggle(allergen)}
                    />
                    <span>{allergen}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <button type="submit" className="reg-btn" disabled={loading}>
            {loading ? "Saving Profile..." : "Complete Registration"}
          </button>
        </form>
        
      </div>
    </div>
  );
}