import { createContext, useContext, useEffect, useState } from "react";
import { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: "admin" | "manager";
}

interface AdminAuthContextType {
  user: User | null;
  adminUser: AdminUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

const ADMIN_SESSION_KEY = "wisma_eldorado_admin_session";
const LOCAL_ACCOUNTS = [
  {
    id: "wisma-admin-01",
    email: "admin@wismaeldorado.com",
    passwordHash:
      "d6017023b762b6f6e75075012311bd20698170a8a03457d0a722cd2e940d563c",
    name: "Admin Wisma Eldorado",
    role: "admin" as const,
  },
  {
    id: "wisma-demo-01",
    email: "demo@wismaeldorado.com",
    passwordHash:
      "150381d0b23c442a9373ab6bc163211ffe4fdc0ebbe974fd5423292d1aad47f9",
    name: "Demo Pengelola",
    role: "manager" as const,
  },
];

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return context;
};

export const AdminAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  const buildFallbackAdmin = (authUser: User): AdminUser => {
    const email = authUser.email ?? "";
    const nameFromMeta =
      typeof authUser.user_metadata?.name === "string" && authUser.user_metadata.name.trim()
        ? authUser.user_metadata.name.trim()
        : email.split("@")[0] || "Admin";
    return {
      id: authUser.id,
      email,
      name: nameFromMeta,
      role: "admin",
    };
  };

  const fetchAdminUser = async (authUser: User): Promise<AdminUser> => {
    try {
      const { data, error } = await supabase
        .from("admin_users")
        .select("id, email, name, role")
        .eq("id", authUser.id)
        .eq("is_active", true)
        .maybeSingle();

      if (!error && data) {
        return {
          id: data.id,
          email: data.email,
          name: data.name,
          role: (data.role as "admin" | "manager") || "admin",
        };
      }
    } catch {
      // Fallback if admin_users table is unavailable
    }

    return buildFallbackAdmin(authUser);
  };

  useEffect(() => {
    let mounted = true;

    // Purge any legacy demo login data
    try {
      localStorage.removeItem("demo_admin_session");
      sessionStorage.removeItem("wisma_eldorado_demo_admin");
    } catch {
      // Ignore storage access errors
    }

    const initAuth = async () => {
      // Restore active admin session if present (localStorage for installed PWA persistence)
      const stored = localStorage.getItem(ADMIN_SESSION_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (mounted && parsed?.user && parsed?.adminUser) {
            setUser(parsed.user as User);
            setAdminUser(parsed.adminUser as AdminUser);
            setLoading(false);
            return;
          }
        } catch {
          localStorage.removeItem(ADMIN_SESSION_KEY);
        }
      }

      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!mounted) return;

        if (session?.user) {
          setUser(session.user);
          const profile = await fetchAdminUser(session.user);
          if (mounted) setAdminUser(profile);
        } else {
          setUser(null);
          setAdminUser(null);
        }
      } catch {
        // Ignore if Supabase project is unreachable
      } finally {
        if (mounted) setLoading(false);
      }
    };

    initAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!mounted) return;

      if (session?.user) {
        setUser(session.user);
        const profile = await fetchAdminUser(session.user);
        if (mounted) {
          setAdminUser(profile);
          setLoading(false);
        }
      } else {
        const hasSession = Boolean(localStorage.getItem(ADMIN_SESSION_KEY));
        if (!hasSession) {
          setUser(null);
          setAdminUser(null);
        }
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const localAccount = LOCAL_ACCOUNTS.find((acc) => acc.email === cleanEmail);

    if (localAccount) {
      const passwordHash = await sha256Hex(password);
      if (passwordHash === localAccount.passwordHash) {
        const adminSessionUser = {
          id: localAccount.id,
          email: localAccount.email,
        } as unknown as User;
        const adminProfile: AdminUser = {
          id: localAccount.id,
          email: localAccount.email,
          name: localAccount.name,
          role: localAccount.role,
        };
        setUser(adminSessionUser);
        setAdminUser(adminProfile);
        localStorage.setItem(
          ADMIN_SESSION_KEY,
          JSON.stringify({ user: adminSessionUser, adminUser: adminProfile })
        );
        return { error: null };
      }
      return { error: new Error("Invalid credentials") };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) {
        return { error: new Error(error.message) };
      }

      if (data.user) {
        setUser(data.user);
        const profile = await fetchAdminUser(data.user);
        setAdminUser(profile);
      }

      return { error: null };
    } catch {
      return { error: new Error("Auth service unavailable") };
    }
  };

  const signOut = async () => {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    setUser(null);
    setAdminUser(null);
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore if Supabase is unreachable
    }
  };

  // Auto-logout admin after 30 minutes of inactivity
  useEffect(() => {
    if (!user || !adminUser) return;

    const INACTIVITY_LIMIT_MS = 30 * 60 * 1000;
    let timer = window.setTimeout(() => {
      void signOut();
    }, INACTIVITY_LIMIT_MS);

    const resetTimer = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        void signOut();
      }, INACTIVITY_LIMIT_MS);
    };

    const events: (keyof WindowEventMap)[] = [
      "mousedown",
      "keydown",
      "touchstart",
      "scroll",
    ];
    events.forEach((ev) => window.addEventListener(ev, resetTimer, { passive: true }));

    return () => {
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, resetTimer));
    };
  }, [user, adminUser]);

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        adminUser,
        loading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};
