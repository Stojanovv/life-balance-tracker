import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  subscribeAuth,
  getUserLogs,
  getUserBadges,
  refreshUser,
  logout as authLogout,
} from '../services/dataService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [logs, setLogs] = useState([]);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUserData = useCallback(async (uid) => {
    const [userLogs, userBadges, freshUser] = await Promise.all([
      getUserLogs(uid),
      getUserBadges(uid),
      refreshUser(uid),
    ]);
    setLogs(userLogs);
    setBadges(userBadges);
    if (freshUser) setUser(freshUser);
  }, []);

  useEffect(() => {
    const unsub = subscribeAuth(async (authUser) => {
      if (authUser) {
        setUser(authUser);
        await loadUserData(authUser.uid);
      } else {
        setUser(null);
        setLogs([]);
        setBadges([]);
      }
      setLoading(false);
    });
    return unsub;
  }, [loadUserData]);

  const refresh = useCallback(async () => {
    if (user?.uid) await loadUserData(user.uid);
  }, [user?.uid, loadUserData]);

  const logout = async () => {
    await authLogout();
    setUser(null);
    setLogs([]);
    setBadges([]);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, logs, setLogs, badges, setBadges, loading, refresh, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
