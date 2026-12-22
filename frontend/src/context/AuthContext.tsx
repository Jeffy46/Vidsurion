import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api } from "../services/api";
import type {
  AuthUser,
  FavoriteItem,
  FavoriteMediaType,
} from "../types/Favorite";

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  favorites: FavoriteItem[];
  favoritesLoading: boolean;
  favoritesError: string | null;
  refreshAuth: () => Promise<void>;
  refreshFavorites: () => Promise<void>;
  addFavorite: (tmdbId: number, mediaType: FavoriteMediaType) => Promise<void>;
  removeFavorite: (id: number) => Promise<void>;
  getFavoriteId: (
    tmdbId: number,
    mediaType: FavoriteMediaType,
  ) => number | undefined;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Provides authentication state and favorites actions to descendant components.
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [favoritesLoading, setFavoritesLoading] = useState(false);
  const [favoritesError, setFavoritesError] = useState<string | null>(null);

  // Clears all cached favorites and error state.
  const clearFavorites = useCallback(() => {
    setFavorites([]);
    setFavoritesError(null);
  }, []);

  // Loads the authenticated user's favorites from the backend.
  const refreshFavorites = useCallback(
    async (isActive: () => boolean = () => true) => {
      setFavoritesLoading(true);
      setFavoritesError(null);
      try {
        const data = await api.getFavorites();
        if (isActive()) setFavorites(data);
      } catch (err) {
        if (isActive()) {
          setFavoritesError(
            err instanceof Error ? err.message : "Failed to load favorites.",
          );
        }
      } finally {
        if (isActive()) setFavoritesLoading(false);
      }
    },
    [],
  );

  // Loads the current session user and refreshes favorites when authenticated.
  const loadSession = useCallback(
    async (isActive: () => boolean = () => true) => {
      try {
        const currentUser = await api.getCurrentUser();
        if (!isActive()) return;
        setUser(currentUser);
        if (currentUser.authenticated) {
          await refreshFavorites(isActive);
        } else {
          clearFavorites();
        }
      } catch {
        if (isActive()) {
          setUser({ authenticated: false });
          clearFavorites();
        }
      } finally {
        if (isActive()) setLoading(false);
      }
    },
    [clearFavorites, refreshFavorites],
  );

  // Re-fetches authentication status and favorites on demand.
  const refreshAuth = useCallback(async () => {
    setLoading(true);
    await loadSession();
  }, [loadSession]);

  useEffect(() => {
    let active = true;
    void loadSession(() => active);
    return () => {
      active = false;
    };
  }, [loadSession]);

  // Saves a media item to favorites and prepends it to local state.
  const addFavorite = useCallback(
    async (tmdbId: number, mediaType: FavoriteMediaType) => {
      const created = await api.addFavorite(tmdbId, mediaType);
      setFavorites((prev) =>
        prev.some((item) => item.id === created.id) ? prev : [created, ...prev],
      );
    },
    [],
  );

  // Deletes a favorite on the backend and removes it from local state.
  const removeFavorite = useCallback(async (id: number) => {
    await api.removeFavorite(id);
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Looks up the saved favorite ID for a TMDB item if present.
  const getFavoriteId = useCallback(
    (tmdbId: number, mediaType: FavoriteMediaType) =>
      favorites.find(
        (item) => item.tmdbId === tmdbId && item.mediaType === mediaType,
      )?.id,
    [favorites],
  );

  // Logs out the user and resets local auth and favorites state.
  const logout = useCallback(async () => {
    await api.logout();
    setUser({ authenticated: false });
    clearFavorites();
  }, [clearFavorites]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user?.authenticated),
      loading,
      favorites,
      favoritesLoading,
      favoritesError,
      refreshAuth,
      refreshFavorites: () => refreshFavorites(),
      addFavorite,
      removeFavorite,
      getFavoriteId,
      logout,
    }),
    [
      user,
      loading,
      favorites,
      favoritesLoading,
      favoritesError,
      refreshAuth,
      refreshFavorites,
      addFavorite,
      removeFavorite,
      getFavoriteId,
      logout,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Returns the active authentication context or throws if used outside AuthProvider.
export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
