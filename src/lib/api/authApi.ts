import { supabase } from "../supabase";
import type { User as SupabaseUser } from "@supabase/supabase-js";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  session: any;
}

// Helper function to transform Supabase user to our User type
const transformUser = (supabaseUser: SupabaseUser, username?: string): User => {
  return {
    id: supabaseUser.id,
    email: supabaseUser.email || "",
    username: username || supabaseUser.user_metadata?.username || supabaseUser.email?.split("@")[0] || "user",
    avatar: supabaseUser.user_metadata?.avatar_url || supabaseUser.user_metadata?.avatar,
    createdAt: supabaseUser.created_at || new Date().toISOString(),
  };
};

export const authApi = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    });

    if (error) {
      throw new Error(error.message);
    }

    if (!data.user || !data.session) {
      throw new Error("Login failed: No user or session returned");
    }

    // Get user profile with username from database
    let user: User;
    try {
      const { data: profile } = await supabase
        .from("profiles")
        .select("username, avatar")
        .eq("id", data.user.id)
        .single();

      user = transformUser(data.user, profile?.username);
    } catch (err) {
      // If profile doesn't exist, use user metadata
      user = transformUser(data.user);
    }
    
    return {
      user,
      session: data.session,
    };
  },

  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    // Sign up the user - trigger will automatically create profile
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: userData.email,
      password: userData.password,
      options: {
        data: {
          username: userData.username,
        },
      },
    });

    if (authError) {
      throw new Error(authError.message);
    }

    if (!authData.user) {
      throw new Error("Registration failed: No user returned");
    }

    // Wait a bit for trigger to create profile, then fetch it
    let profile = null;
    try {
      // Give the trigger a moment to execute
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("username, avatar")
        .eq("id", authData.user.id)
        .single();
      
      if (!profileError && profileData) {
        profile = profileData;
      }
    } catch (err) {
      console.warn("Error fetching profile after signup:", err);
    }

    // If profile wasn't created by trigger, create it manually
    if (!profile) {
      try {
        const { data: newProfile, error: createError } = await supabase
          .from("profiles")
          .insert({
            id: authData.user.id,
            username: userData.username,
            email: userData.email,
          })
          .select("username, avatar")
          .single();

        if (!createError && newProfile) {
          profile = newProfile;
        }
      } catch (err) {
        console.warn("Error creating profile manually:", err);
      }
    }

    const user = transformUser(authData.user, profile?.username || userData.username);
    
    return {
      user,
      session: authData.session,
    };
  },

  logout: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Logout error:", error);
    }
  },

  getCurrentUser: async (): Promise<User> => {
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error || !user) {
      throw new Error(error?.message || "Not authenticated");
    }

    // Try to get profile from database
    try {
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("username, avatar")
        .eq("id", user.id)
        .single();

      if (!profileError && profile) {
        return transformUser(user, profile.username);
      }
    } catch (err) {
      console.warn("Error fetching profile:", err);
    }

    return transformUser(user);
  },

  getSession: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },

  onAuthStateChange: (callback: (user: User | null) => void) => {
    return supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        try {
          // Get profile from database
          const { data: profile } = await supabase
            .from("profiles")
            .select("username, avatar")
            .eq("id", session.user.id)
            .single();
          
          const user = transformUser(session.user, profile?.username);
          callback(user);
        } catch (err) {
          // If profile fetch fails, use user metadata
          const user = transformUser(session.user);
          callback(user);
        }
      } else {
        callback(null);
      }
    });
  },
};

// Temporary apiClient for backward compatibility with other API files
// TODO: Migrate deedsApi, galaxyApi, and userApi to use Supabase directly
const apiClient = {
  get: async (url: string) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      throw new Error("Not authenticated");
    }
    // This is a placeholder - will need to implement proper API calls
    throw new Error(`API endpoint not implemented: GET ${url}. Please migrate to Supabase.`);
  },

  post: async (url: string, data: any) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      throw new Error("Not authenticated");
    }
    throw new Error(`API endpoint not implemented: POST ${url}. Please migrate to Supabase.`);
  },

  patch: async (url: string, data: any) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      throw new Error("Not authenticated");
    }
    throw new Error(`API endpoint not implemented: PATCH ${url}. Please migrate to Supabase.`);
  },

  delete: async (url: string) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      throw new Error("Not authenticated");
    }
    throw new Error(`API endpoint not implemented: DELETE ${url}. Please migrate to Supabase.`);
  },
};

export default apiClient;
