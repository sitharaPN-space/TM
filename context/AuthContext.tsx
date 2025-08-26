import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import * as SecureStore from "expo-secure-store";
import { loginApi, registerApi } from "../api/auth";

type AuthContextType = {
  token: string | null;
  initialized: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>; // NEW
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const TOKEN_KEY = "auth_token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const saved = await SecureStore.getItemAsync(TOKEN_KEY);
        if (saved) setToken(saved);
      } finally {
        setInitialized(true);
      }
    })();
  }, []);

  const persistToken = async (t: string) => {
    setToken(t);
    await SecureStore.setItemAsync(TOKEN_KEY, t);
  };

  const signIn = async (email: string, password: string) => {
    const t = await loginApi(email, password); // throws on invalid creds
    await persistToken(t);
  };

  const signUp = async (email: string, password: string) => {
    const t = await registerApi(email, password);
    await persistToken(t);
  };

  const signOut = async () => {
    setToken(null);
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  };

  const value = useMemo(
    () => ({ token, initialized, signIn, signOut, signUp }),
    [token, initialized]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
