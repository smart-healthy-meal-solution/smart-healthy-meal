import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { supabase } from "../services/supabaseClient";

export default function ProtectedRoute({ adminOnly = false }) {
  const [session, setSession] = useState(null);
  const [hasProfile, setHasProfile] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [checkedPath, setCheckedPath] = useState(null);
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;

    const checkAuthAndProfile = async (currentSession) => {
      if (!currentSession) {
        if (isMounted) {
          setSession(null);
          setHasProfile(false);
          setIsAdmin(false);
          setCheckedPath(location.pathname);
          setLoading(false);
        }
        return;
      }

      const { data, error } = await supabase
        .from("Users")
        .select("UserID, Age, Admin")
        .eq("UserID", currentSession.user.id)
        .maybeSingle();

      if (error) {
        console.error("ProtectedRoute check error:", error.message);
      }

      if (isMounted) {
        setSession(currentSession);
        setHasProfile(Boolean(data && data.Age));
        setIsAdmin(Boolean(data?.Admin));
        setCheckedPath(location.pathname);
        setLoading(false);
      }
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      checkAuthAndProfile(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      checkAuthAndProfile(newSession);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [location.pathname]);

  if (loading || (!hasProfile && !isAdmin && checkedPath !== location.pathname)) {
    return (
      <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>
        Checking authentication...
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  // Admins never need or get access to /register
  if (isAdmin && location.pathname === "/register") {
    return <Navigate to="/admin" replace />;
  }

  // Only force normal (non-admin) users to finish /register
  if (!isAdmin && !hasProfile && location.pathname !== "/register") {
    return <Navigate to="/register" replace />;
  }

  // Normal users who already completed registration can't revisit /register
  if (!isAdmin && hasProfile && location.pathname === "/register") {
    return <Navigate to="/home" replace />;
  }

  // Block non-admins from admin routes
  if (adminOnly && !isAdmin) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet context={{ isAdmin }} />;
}