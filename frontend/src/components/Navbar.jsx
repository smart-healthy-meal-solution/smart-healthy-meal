import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";

export default function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const checkUserAndRole = async (user) => {
      if (!user) {
        if (isMounted) {
          setIsLoggedIn(false);
          setIsAdmin(false);
        }
        return;
      }

      const { data: userRecord } = await supabase
        .from("Users")
        .select("Admin")
        .eq("UserID", user.id)
        .maybeSingle();

      if (isMounted) {
        setIsLoggedIn(true);
        setIsAdmin(Boolean(userRecord?.Admin));
      }
    };

    supabase.auth.getUser().then(({ data: { user } }) => {
      checkUserAndRole(user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      checkUserAndRole(session?.user ?? null);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    setIsAdmin(false);
    navigate("/login", { replace: true });
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <header className="navbar">
      <nav className="navbar-links">
        
        <NavLink
          to="/home"
          className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
        >
          Home
        </NavLink>

        <NavLink
          to="/menu"
          className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
        >
          Menu
        </NavLink>
        <NavLink
          to="/chat"
          className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
        >
          AI Nutritionist <span className="badge-mint">AI</span>
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
        >
          Cart
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
        >
          Profile
        </NavLink>

        {isAdmin && (
          <NavLink
            to="/admin"
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
            Admin Dashboard
          </NavLink>
        )}

        <button
          type="button"
          onClick={handleLogout}
          className="nav-item nav-logout-btn"
          style={{
            background: "transparent",
            border: "1px solid currentColor",
            borderRadius: "6px",
            padding: "0.35rem 0.75rem",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </nav>
    </header>
  );
}