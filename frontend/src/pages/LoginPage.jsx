import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
import "../styles/login.css";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (isSignUp) {
          const { data, error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { username },
            },
          });

          if (signUpError) {
            setError(signUpError.message);
          } else if (data?.session) {
            navigate("/register");
          } else {
            setMessage("Account created! Please disable 'Confirm email' in Supabase or verify your inbox before logging in.");
            setIsSignUp(false);
          }
        }
        else {
          const { error: signInError } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
  email: email,
  password,
});

    if (error) throw error;

    const user = data.user;
    if (user) {
      const { data: userRecord } = await supabase
        .from("Users")
        .select("Admin, Age")
        .eq("UserID", user.id)
        .maybeSingle();

      if (!userRecord || !userRecord.Age) {
  navigate("/register", { replace: true });
} else if (userRecord.Admin) {
  navigate("/admin", { replace: true }); // Change to "/home" if admins should also land on Home first
} else {
  navigate("/home", { replace: true });
}
    }
  } catch (err) {
    setError(err.message || "Login failed.");
  } finally {
    setLoading(false);
  }
};

          if (signInError) {
            setError(signInError.message);
          } else {
            navigate("/home");
          }
        }
      } catch (err) {
        setError(err.message || "An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <span className="auth-badge">AI-Powered Nutrition</span>
        <h2>{isSignUp ? "Create Account" : "Welcome Back"}</h2>
        <p className="auth-subtitle">
          {isSignUp
            ? "Sign up for Smart Healthy Meal"
            : "Log in to order your healthy meal"}
        </p>

        {error && <div className="auth-alert error">{error}</div>}
        {message && <div className="auth-alert success">{message}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isSignUp && (
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="e.g. Zayar"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Min. 6 characters"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Please wait..." : isSignUp ? "Sign Up" : "Log In"}
          </button>
        </form>

        <p className="auth-toggle">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
          <span
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError("");
              setMessage("");
            }}
          >
            {isSignUp ? "Log In" : "Sign Up"}
          </span>
        </p>
      </div>
    </div>
  );
}