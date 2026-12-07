import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";

export default function Register() {
    const navigate = useNavigate();
    // Auth & Profile State
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        age: "",
        gender: "",
        activityLevel: "moderate",
        weight: "",
        height: "",
        weightGoal: "maintain",
    });


    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // 1. Register user in Supabase Auth
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
            });

            if (authError) throw authError;

            // 2. Insert health metrics into a 'profiles' table
            if (authData?.user) {
                const { error: profileError } = await supabase
                    .from("profiles")
                    .insert([
                        {
                            id: authData.user.id,
                            age: parseInt(formData.age, 10),
                            gender: formData.gender,
                            activity_level: formData.activityLevel,
                            weight_kg: parseFloat(formData.weight),
                            height_cm: parseFloat(formData.height),
                            weight_goal: formData.weightGoal,
                        },
                    ]);

                if (profileError) throw profileError;
            }

            // Redirect upon success
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: "450px", margin: "2rem auto", padding: "1.5rem", border: "1px solid #ccc", borderRadius: "8px" }}>
            <h2>Create Your Account</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {/* Account Credentials */}
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "0.5rem" }}
                    />
                </div>

                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        required
                        minLength={6}
                        value={formData.password}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "0.5rem" }}
                    />
                </div>

                {/* Age */}
                <div>
                    <label htmlFor="age">Age</label>
                    <input
                        id="age"
                        type="number"
                        name="age"
                        min="13"
                        max="120"
                        required
                        value={formData.age}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "0.5rem" }}
                    />
                </div>

                {/* Gender */}
                <div>
                    <label htmlFor="gender">Gender</label>
                    <select
                        id="gender"
                        name="gender"
                        required
                        value={formData.gender}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "0.5rem" }}
                    >
                        <option value="" disabled>Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                {/* Weight (kg) */}
                <div>
                    <label htmlFor="weight">Weight (kg)</label>
                    <input
                        id="weight"
                        type="number"
                        name="weight"
                        step="0.1"
                        min="20"
                        max="500"
                        required
                        value={formData.weight}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "0.5rem" }}
                    />
                </div>

                {/* Height (cm) */}
                <div>
                    <label htmlFor="height">Height (cm)</label>
                    <input
                        id="height"
                        type="number"
                        name="height"
                        step="0.1"
                        min="50"
                        max="300"
                        required
                        value={formData.height}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "0.5rem" }}
                    />
                </div>

                {/* Radio Buttons: Activity Level */}
                <fieldset style={{ border: "1px solid #ddd", padding: "0.75rem", borderRadius: "4px" }}>
                    <legend>Activity Level</legend>
                    {[
                        { value: "sedentary", label: "Sedentary (little to no exercise)" },
                        { value: "light", label: "Lightly active (1–3 days/week)" },
                        { value: "moderate", label: "Moderately active (3–5 days/week)" },
                        { value: "active", label: "Very active (6–7 days/week)" },
                    ].map((option) => (
                        <label key={option.value} style={{ display: "block", marginBottom: "0.4rem" }}>
                            <input
                                type="radio"
                                name="activityLevel"
                                value={option.value}
                                checked={formData.activityLevel === option.value}
                                onChange={handleChange}
                                style={{ marginRight: "0.5rem" }}
                            />
                            {option.label}
                        </label>
                    ))}
                </fieldset>

                {/* Radio Buttons: Weight Goal */}
                <fieldset style={{ border: "1px solid #ddd", padding: "0.75rem", borderRadius: "4px" }}>
                    <legend>Weight Goal</legend>
                    {[
                        { value: "lose", label: "Lose weight" },
                        { value: "maintain", label: "Maintain weight" },
                        { value: "gain", label: "Gain weight" },
                    ].map((option) => (
                        <label key={option.value} style={{ display: "block", marginBottom: "0.4rem" }}>
                            <input
                                type="radio"
                                name="weightGoal"
                                value={option.value}
                                checked={formData.weightGoal === option.value}
                                onChange={handleChange}
                                style={{ marginRight: "0.5rem" }}
                            />
                            {option.label}
                        </label>
                    ))}
                </fieldset>

                <button
                    type="submit"
                    disabled={loading}
                    style={{ padding: "0.75rem", backgroundColor: "#2563eb", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
                >
                    {loading ? "Registering..." : "Complete Registration"}
                </button>
            </form>
        </div>

    );
}