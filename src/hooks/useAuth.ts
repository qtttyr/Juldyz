import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { authApi } from "../lib/api/authApi";
import { userApi } from "../lib/api/userApi";

// Helper functions for localStorage
const saveUserToStorage = (user: any) => {
  try {
    localStorage.setItem("juldyz_user", JSON.stringify(user));
    localStorage.setItem("juldyz_auth_timestamp", Date.now().toString());
  } catch (err) {
    console.error("Error saving user to localStorage:", err);
  }
};

const getUserFromStorage = () => {
  try {
    const user = localStorage.getItem("juldyz_user");
    return user ? JSON.parse(user) : null;
  } catch (err) {
    console.error("Error reading user from localStorage:", err);
    return null;
  }
};

const clearUserFromStorage = () => {
  try {
    localStorage.removeItem("juldyz_user");
    localStorage.removeItem("juldyz_auth_timestamp");
  } catch (err) {
    console.error("Error clearing localStorage:", err);
  }
};

export function useAuth() {
  const navigate = useNavigate();
  const { user, isLoading, isAuthenticated, error, setUser, setLoading, setError, logout: logoutStore } =
    useAuthStore();
  const [isInitializing, setIsInitializing] = useState(true);

  // Initialize auth state from Supabase session and localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      setIsInitializing(true);
      try {
        // First, try to restore from localStorage
        const cachedUser = getUserFromStorage();
        
        // Then verify with Supabase
        const session = await authApi.getSession();
        if (session?.user) {
          try {
            const currentUser = await authApi.getCurrentUser();
            setUser(currentUser);
            saveUserToStorage(currentUser);
          } catch (err) {
            console.error("Error fetching user:", err);
            // If verification fails, clear cached user
            clearUserFromStorage();
            setUser(null);
          }
        } else if (cachedUser) {
          // Session expired but we have cached user - clear it
          clearUserFromStorage();
          setUser(null);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Error initializing auth:", err);
        clearUserFromStorage();
        setUser(null);
      } finally {
        setIsInitializing(false);
        setLoading(false);
      }
    };

    initializeAuth();

    // Subscribe to auth state changes
    const { data: { subscription } } = authApi.onAuthStateChange((user) => {
      if (user) {
        setUser(user);
        saveUserToStorage(user);
      } else {
        logoutStore();
        clearUserFromStorage();
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setUser, setLoading, logoutStore]);

  const login = useCallback(
    async (email: string, password: string) => {
      setLoading(true);
      setError(null);
      try {
        const response = await authApi.login({ email, password });
        setUser(response.user);
        saveUserToStorage(response.user);
        // Redirect to galaxy after successful login
        setTimeout(() => navigate("/galaxy"), 100);
        return response;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Ошибка входа";
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setError, setUser, navigate]
  );

  const register = useCallback(
    async (email: string, username: string, password: string) => {
      setLoading(true);
      setError(null);
      try {
        const response = await authApi.register({ email, username, password });
        setUser(response.user);
        saveUserToStorage(response.user);
        // Redirect to galaxy after successful registration
        setTimeout(() => navigate("/galaxy"), 100);
        return response;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Ошибка регистрации";
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setError, setUser]
  );

  const updateProfile = useCallback(
    async (updates: any) => {
      if (!user) return;
      setLoading(true);
      setError(null);
      try {
        const updatedUser = await userApi.updateProfile(user.id, updates);
        setUser({ ...user, ...updatedUser });
        setError(null);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Update failed";
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [user, setUser, setLoading, setError]
  );

  const handleLogout = useCallback(async () => {
    setLoading(true);
    try {
      await authApi.logout();
      clearUserFromStorage();
      logoutStore();
      navigate("/");
    } catch (err) {
      console.error("Logout error:", err);
      // Still logout locally even if API call fails
      clearUserFromStorage();
      logoutStore();
      navigate("/");
    } finally {
      setLoading(false);
    }
  }, [logoutStore, setLoading, navigate]);

  return {
    user,
    isLoading: isLoading || isInitializing,
    isAuthenticated,
    error,
    login,
    register,
    updateProfile,
    logout: handleLogout,
  };
}
