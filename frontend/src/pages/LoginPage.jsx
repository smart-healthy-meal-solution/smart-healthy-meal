<<<<<<< HEAD
import { useState } from "react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loggedInUser, setLoggedInUser] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        // Basic validation
        if (!email || !password.trim()) {
            setError('Please enter both email and password.');
            return;
        }

        if (!/\S+@\S+\.\S+/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        setLoggedInUser(email);
    };

    if (loggedInUser) {
        return (
            <div style={styles.container}>
                <div style={styles.card}>
                    <h2 style={styles.title}>Welcome!</h2>
                    <p style={styles.subtitle}>Logged in as {loggedInUser}</p>
                    <button
                        style={styles.button}
                        onClick={() => {
                            setLoggedInUser(null);
                            setEmail("");
                            setPassword("");
                        }}
                    >
                        Log Out
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <form onSubmit={handleSubmit} style={styles.card} noValidate>
                <h2 style={styles.title}>Login</h2>
                <p style={styles.subtitle}>Sign in to your account</p>

                {error && <div style={styles.error}>{error}</div>}

                <div style={styles.group}>
                    <label htmlFor="email" style={styles.label}>
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={styles.input}
                    />
                </div>

                <div style={styles.group}>
                    <label htmlFor="password" style={styles.label}>
                        Password
                    </label>
                    <div style={styles.passwordWrapper}>
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{ ...styles.input, paddingRight: "60px" }}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            style={styles.toggleBtn}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>
                </div>

                <button type="submit" style={styles.button}>
                    Login
                </button>
            </form>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f3f4f6",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "16px",
    },
    card: {
        width: "100%",
        maxWidth: "380px",
        backgroundColor: "#ffffff",
        padding: "32px",
        borderRadius: "12px",
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
    },
    title: {
        margin: "0 0 6px",
        fontSize: "24px",
        color: "#111827",
    },
    subtitle: {
        margin: "0 0 24px",
        fontSize: "14px",
        color: "#6b7280",
    },
    error: {
        backgroundColor: "#fee2e2",
        color: "#b91c1c",
        padding: "10px 12px",
        borderRadius: "8px",
        fontSize: "14px",
        marginBottom: "16px",
    },
    group: {
        marginBottom: "16px",
    },
    label: {
        display: "block",
        marginBottom: "6px",
        fontSize: "14px",
        fontWeight: "500",
        color: "#374151",
    },
    input: {
        width: "100%",
        padding: "10px 12px",
        fontSize: "15px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        boxSizing: "border-box",
    },
    passwordWrapper: {
        position: "relative",
        display: "flex",
        alignItems: "center",
    },
    toggleBtn: {
        position: "absolute",
        right: "10px",
        background: "none",
        border: "none",
        color: "#2563eb",
        fontSize: "13px",
        fontWeight: "600",
        cursor: "pointer",
    },
    button: {
        width: "100%",
        padding: "11px",
        marginTop: "8px",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        border: "none",
        borderRadius: "8px",
        fontSize: "15px",
        fontWeight: "600",
        cursor: "pointer",
    },
}
=======
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import '../styles/login.css';

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    if (isSignUp) {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { username },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
      } else {
        setMessage('Account created! Check your email to confirm (or log in if confirmation is disabled).');
        setIsSignUp(false);
      }
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
      } else {
        navigate('/menu'); // Redirects to MenuPage after successful login
      }
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
        <p className="auth-subtitle">
          {isSignUp ? 'Sign up for Smart Healthy Meal' : 'Log in to order your healthy meal'}
        </p>

        {error && <div className="auth-alert error">{error}</div>}
        {message && <div className="auth-alert success">{message}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isSignUp && (
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="e.g. Zayar"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Please wait...' : isSignUp ? 'Sign Up' : 'Log In'}
          </button>
        </form>

        <p className="auth-toggle">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <span onClick={() => { setIsSignUp(!isSignUp); setError(''); setMessage(''); }}>
            {isSignUp ? 'Log In' : 'Sign Up'}
          </span>
        </p>
      </div>
    </div>
  );
}
>>>>>>> e7257815391335a6856e8db230cfdf1c78bb9871
