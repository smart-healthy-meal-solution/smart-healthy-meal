import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";

export default function ProfilePage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
          navigate("/login", { replace: true });
          return;
        }

        const { data, error: dbError } = await supabase
            .from("Users")
            .select(`
              *,
              ActivityLevel ( LevelName, Description ),
              WeightGoal ( GoalName, CalorieAdjustment )
            `)
            .eq("UserID", user.id)
            .maybeSingle();

        if (dbError) throw dbError;
        setProfile(data);
      } catch (err) {
        setError(err.message || "Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);


  if (loading) {
    return <div style={{ textAlign: "center", padding: "3rem" }}>Loading your profile...</div>;
  }

  if (error || !profile) {
    return (
      <div style={{ textAlign: "center", padding: "3rem", color: "#b91c1c" }}>
        {error || "Profile not found."}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "680px", margin: "2rem auto", padding: "1.5rem" }}>
      <div
        style={{
          background: "var(--bg-card, #ffffff)",
          border: "1px solid var(--secondary, #e5e7eb)",
          borderRadius: "12px",
          padding: "2rem",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <div>
            <h2 style={{ margin: 0 }}>{profile.Username || "My Profile"}</h2>
            <p style={{ margin: "0.25rem 0 0", color: "var(--text-muted, #6b7280)" }}>
              {profile.Email} {profile.PhoneNumber ? `• ${profile.PhoneNumber}` : ""}
            </p>
          </div>
          <span
            style={{
              padding: "0.4rem 0.8rem",
              borderRadius: "999px",
              background: "rgba(60, 179, 113, 0.15)",
              color: "var(--primary, #2e8b57)",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            Stamps: {profile.StampBalance ?? 0}
          </span>
        </div>

        {/* Auto-Calculated Daily Nutrition Targets */}
        <h3 style={{ marginBottom: "0.75rem" }}>Daily Nutrition Targets</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "0.75rem",
            marginBottom: "1.5rem",
          }}
        >
          <StatCard label="Lunch Goal" value={`${Math.round(profile.CaloriesNeeded ?? 0)} kcal`} highlight />
          <StatCard label="Safe Range" value={`${Math.round(profile.CaloriesMin ?? 0)}–${Math.round(profile.CaloriesMax ?? 0)} kcal`} />
          <StatCard label="BMR" value={`${Math.round(profile.BMR ?? 0)} kcal/day`} />
        </div>

        {/* Biometrics & Preferences */}
        <h3 style={{ marginBottom: "0.75rem" }}>Health Details</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "0.75rem",
            marginBottom: "2rem",
            fontSize: "0.95rem",
          }}
        >
          <div><strong>Age:</strong> {profile.Age}</div>
          <div><strong>Gender:</strong> {profile.Gender}</div>
          <div><strong>Weight:</strong> {profile.Weight} kg</div>
          <div><strong>Height:</strong> {profile.Height} cm</div>
          <div><strong>Activity Level:</strong> {profile.ActivityLevel?.LevelName || profile.ActivityLevelID}</div>
          <div><strong>Weight Goal:</strong> {profile.WeightGoal?.GoalName || profile.WeightGoalID}</div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button
            onClick={() => navigate("/menu")}
            style={{
              flex: 1,
              padding: "0.75rem",
              borderRadius: "8px",
              border: "none",
              background: "var(--primary, #3cb371)",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Browse Healthy Menu
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, highlight }) {
  return (
    <div
      style={{
        padding: "0.9rem",
        borderRadius: "8px",
        border: highlight ? "1.5px solid var(--primary, #3cb371)" : "1px solid #e5e7eb",
        background: highlight ? "rgba(60, 179, 113, 0.08)" : "transparent",
      }}
    >
      <div style={{ fontSize: "0.8rem", color: "var(--text-muted, #6b7280)" }}>{label}</div>
      <div style={{ fontSize: "1.1rem", fontWeight: 700, marginTop: "0.25rem" }}>{value}</div>
    </div>
  );
}