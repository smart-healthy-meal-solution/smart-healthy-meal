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

const WEIGHT_GOALS = [
  { value: "Lose weight", label: "Lose weight", desc: "Calorie deficit for steady fat loss" },
  { value: "Maintain weight", label: "Maintain weight", desc: "Balanced calories to keep current weight" },
  { value: "Gain weight", label: "Gain weight", desc: "Calorie surplus for healthy weight/muscle gain" },
];

export default function RegistrationPage() {
  const navigate = useNavigate();

  const [activityLevels, setActivityLevels] = useState([]);
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [activityLevelId, setActivityLevelId] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [allergies, setAllergies] = useState([]);
  const [weightGoal, setWeightGoal] = useState("Maintain weight");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchActivityLevels = async () => {
      const { data, error: fetchError } = await supabase
        .from("ActivityLevel")
        .select("*")
        .order("id", { ascending: true });

      if (!fetchError && data) {
        setActivityLevels(data);
        if (data.length > 0) {
          setActivityLevelId(String(data[0].id));
        }
      }
    };

    fetchActivityLevels();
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

      // Save profile details into your public "Users" table
      const { error: dbError } = await supabase.from("Users").upsert({
        id: user.id,
        email: user.email,
        username: user.user_metadata?.username || "",
        age: Number(age),
        gender,
        activity_level_id: Number(activityLevelId),
        weight: parseFloat(weight),
        height: parseFloat(height),
        allergies,
        weight_goal: weightGoal,
      });

      if (dbError) {
        throw dbError;
      }

      navigate("/menu");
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

          {/* Activity Level Radio Buttons (from Supabase ActivityLevel table) */}
          <div className="form-group">
            <label>Activity Level</label>
            <div className="radio-stack">
              {activityLevels.map((level) => (
                <label
                  key={level.id}
                  className={`radio-card ${
                    String(activityLevelId) === String(level.id) ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="activityLevel"
                    value={level.id}
                    checked={String(activityLevelId) === String(level.id)}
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

          {/* Weight Goal Radio Buttons */}
          <div className="form-group">
            <label>Weight Goal</label>
            <div className="radio-grid-3">
              {WEIGHT_GOALS.map((goal) => (
                <label
                  key={goal.value}
                  className={`radio-card ${weightGoal === goal.value ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="weightGoal"
                    value={goal.value}
                    checked={weightGoal === goal.value}
                    onChange={(e) => setWeightGoal(e.target.value)}
                    required
                  />
                  <div className="radio-info">
                    <span className="radio-title">{goal.label}</span>
                    <span className="radio-desc">{goal.desc}</span>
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