import React, { useEffect, useState } from 'react';
import { BookOpen, LogOut, UserRound } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Header({ onAuth, onNavigate }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
  }

  return (
    <header className="header portal-header">
      <div className="nav-shell portal-nav-shell">
        <button className="brand brand-button" onClick={() => onNavigate?.('dashboard')} aria-label="Go to dashboard">
          <span className="brand-icon"><BookOpen size={23} /></span>
          <span>Sagot<span className="brand-accent">Kita</span></span>
        </button>
        <div className="nav-cta">
          {user ? (
            <>
              <span className="account-chip"><UserRound size={16} /> {user.user_metadata?.full_name || user.email}</span>
              <button className="button button-quiet" onClick={signOut}><LogOut size={16} /> Log out</button>
            </>
          ) : (
            <>
              <button className="button button-quiet" onClick={() => onAuth?.('login')}>Log in</button>
              <button className="button button-primary" onClick={() => onAuth?.('register')}>Create account</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
