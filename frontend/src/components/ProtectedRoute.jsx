import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';

export default function ProtectedRoute() {
  const [session, setSession] = useState(null);
  const [hasProfile, setHasProfile] = useState(false);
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
          setCheckedPath(location.pathname);
          setLoading(false);
        }
        return;
      }

      const { data, error } = await supabase
        .from('Users')
        .select('UserID, Age')
        .ilike('Email', currentSession.user.email)
        .maybeSingle();

      console.log('ProtectedRoute check:', {
        email: currentSession.user.email,
        data,
        error,
      });

      if (isMounted) {
        setSession(currentSession);
        setHasProfile(Boolean(data && data.Age));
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

  if (loading || (!hasProfile && checkedPath !== location.pathname)) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
        Checking authentication...
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (!hasProfile && location.pathname !== '/register') {
    return <Navigate to="/register" replace />;
  }

  if (hasProfile && location.pathname === '/register') {
    return <Navigate to="/profile" replace />;
  }

  return <Outlet />;
}