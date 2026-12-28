import type { Session } from "@supabase/supabase-js"
import { supabase } from "@/services/supabase"
import { createContext, useState, useContext, useEffect, type ReactNode } from "react";

type Auth = {session: Session | null; loading: boolean}
const AuthContext = createContext<Auth | undefined>(undefined);


export function AuthProvider({children}: { children: ReactNode}) {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const {data} = supabase.auth.onAuthStateChange((_event, next) => {
            setSession(next);
            setLoading(false);
        });
        return () => data.subscription.unsubscribe();
    }, []);

    return<AuthContext.Provider value={{session, loading}}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('useAuth must be used inside AuthProvider');
  return auth;
}