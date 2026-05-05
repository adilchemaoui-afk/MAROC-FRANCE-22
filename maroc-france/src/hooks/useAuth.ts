"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        const { user: supaUser } = data.session;
        const { data: profile } = await supabase
          .from("profiles")
          .select("name, role")
          .eq("id", supaUser.id)
          .single();
        setUser({
          id: supaUser.id,
          email: supaUser.email || "",
          name: profile?.name || supaUser.user_metadata?.name || null,
          role: profile?.role || "user",
        });
      }
      setIsLoading(false);
    };
    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        const { user: u } = session;
        supabase
          .from("profiles")
          .select("name, role")
          .eq("id", u.id)
          .single()
          .then(({ data: profile }) => {
            setUser({
              id: u.id,
              email: u.email || "",
              name: profile?.name || u.user_metadata?.name || null,
              role: profile?.role || "user",
            });
            setIsLoading(false);
          });
      } else {
        setUser(null);
        setIsLoading(false);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    window.location.href = "/";
  };

  return {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
    isLoading,
    logout,
  };
}
