import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { apiGet, apiPost, ApiError, type SessionInfo } from '@/lib/api';

interface SessionUser {
  id: number;
  email: string;
}

interface AuthContextValue {
  user: SessionUser | null;
  isAdmin: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        if (import.meta.env.DEV) {
          // Aperçu local sans PHP : aucun compte actif.
          if (!cancelled) setLoading(false);
          return;
        }
        const data = await apiGet<SessionInfo>('/api/index.php?action=me');
        if (!cancelled) {
          setUser(data.user);
          setIsAdmin(!!data.is_admin);
        }
      } catch {
        // Passerelle injoignable : on reste déconnecté.
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value: AuthContextValue = {
    user,
    isAdmin,
    loading,
    signIn: async (email, password) => {
      try {
        await apiPost('/api/index.php?action=login', { email, password });
        const me = await apiGet<SessionInfo>('/api/index.php?action=me');
        setUser(me.user);
        setIsAdmin(!!me.is_admin);
        return { error: null };
      } catch (e) {
        if (e instanceof ApiError && e.code === 'invalid_credentials') {
          return { error: 'E-mail ou mot de passe incorrect.' };
        }
        return { error: 'Connexion impossible. Veuillez réessayer.' };
      }
    },
    signUp: async (email, password) => {
      try {
        await apiPost('/api/index.php?action=signup', { email, password });
        return { error: null };
      } catch (e) {
        if (e instanceof ApiError && e.code === 'signup_closed') {
          return { error: 'La création de compte est fermée. Un compte administrateur existe déjà.' };
        }
        return { error: "Impossible de créer ce compte. Essayez un autre e-mail ou un mot de passe d'au moins 6 caractères." };
      }
    },
    signOut: async () => {
      try {
        await apiPost('/api/index.php?action=logout', {});
      } finally {
        setUser(null);
        setIsAdmin(false);
      }
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
