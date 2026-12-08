import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
// Re-add your CSS import if your original Navbar had one, e.g.:
// import "../styles/navbar.css";

export default function Navbar() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async (user) => {
      if (!user) {
        setIsAdmin(false);
        return;
      }

      const { data: userRecord } = await supabase
        .from("Users")
        .select("Admin")
        .eq("UserID", user.id)
        .maybeSingle();

      setIsAdmin(Boolean(userRecord?.Admin));
    };

    supabase.auth.getUser().then(({ data: { user } }) => {
      checkAdmin(user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      checkAdmin(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <header className="navbar">
      <nav className="navbar-links">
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
      </nav>
    </header>
  );
}