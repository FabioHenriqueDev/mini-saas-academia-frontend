import { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { ReactNode } from "react";
import { requestMe } from "../services/me/me";


export type User = {
  name: string;
  email: string;
  personal: boolean;
};

type SignInData = {
  token: string;
  user: User;
};

type AuthContextType = {
  token: string | null;
  user: User | null;
  autenticado: boolean;
  loading: boolean;
  signIn: (data: SignInData) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const signOut = useCallback(() => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }, []);

  const signIn = useCallback(({ token, user }: SignInData) => {
    console.log(user)
    localStorage.setItem("token", token);
    setToken(token);
    setUser(user);
  }, []);

  useEffect(() => {
    async function loadUser() {
      if (!token) {
        signOut();
        setLoading(false);
        return;
      }

      try {
        const me = await requestMe(token);
        setUser({ name: me.name, personal: me.personal, email: me.email});
      } catch (err: any) {
        if (err?.status === 401) signOut();
      } finally {
        setLoading(false);
      }
    }

  loadUser();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

  const autenticado = !!token && !!user;
  
  return (
    <AuthContext.Provider value={{ token, user, autenticado, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  return ctx;
}