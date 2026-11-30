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
        if (!email || !password) {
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
