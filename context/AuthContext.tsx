import { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  avatar?: string;
  isSeller: boolean;
  businessName?: string;
  businessCategory?: string;
  businessDescription?: string;
}

interface SignupData {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  location: string;
  isSeller?: boolean;
  businessName?: string;
  businessCategory?: string;
  businessDescription?: string;
}

interface AuthContextValue {
  user: User | null;
  isLoggedIn: boolean;
  isGuest: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
  browseAsGuest: () => void;
  updateUser: (updates: Partial<User>) => void;
  toggleSellerMode: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const AUTH_KEY = '@localmarket_auth';
const USERS_KEY = '@localmarket_users';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(AUTH_KEY).then((stored) => {
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.isGuest) {
          setIsGuest(true);
        } else if (parsed.user) {
          setUser(parsed.user);
        }
      }
      setLoaded(true);
    });
  }, []);

  const login = async (email: string, _password: string): Promise<boolean> => {
    const usersStr = await AsyncStorage.getItem(USERS_KEY);
    const users: User[] = usersStr ? JSON.parse(usersStr) : [];
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setUser(found);
      setIsGuest(false);
      await AsyncStorage.setItem(AUTH_KEY, JSON.stringify({ user: found }));
      return true;
    }
    const newUser: User = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      fullName: email.split('@')[0],
      email,
      phone: '',
      location: '',
      isSeller: false,
    };
    setUser(newUser);
    setIsGuest(false);
    users.push(newUser);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify({ user: newUser }));
    return true;
  };

  const signup = async (data: SignupData): Promise<boolean> => {
    const newUser: User = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      location: data.location,
      isSeller: data.isSeller || false,
      businessName: data.businessName,
      businessCategory: data.businessCategory,
      businessDescription: data.businessDescription,
    };
    const usersStr = await AsyncStorage.getItem(USERS_KEY);
    const users: User[] = usersStr ? JSON.parse(usersStr) : [];
    users.push(newUser);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    setUser(newUser);
    setIsGuest(false);
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify({ user: newUser }));
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsGuest(false);
    AsyncStorage.removeItem(AUTH_KEY);
  };

  const browseAsGuest = () => {
    setIsGuest(true);
    setUser(null);
    AsyncStorage.setItem(AUTH_KEY, JSON.stringify({ isGuest: true }));
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    AsyncStorage.setItem(AUTH_KEY, JSON.stringify({ user: updated }));
    AsyncStorage.getItem(USERS_KEY).then((str) => {
      const users: User[] = str ? JSON.parse(str) : [];
      const idx = users.findIndex((u) => u.id === updated.id);
      if (idx >= 0) users[idx] = updated;
      AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    });
  };

  const toggleSellerMode = () => {
    if (!user) return;
    updateUser({ isSeller: !user.isSeller });
  };

  const value = useMemo(() => ({
    user,
    isLoggedIn: !!user,
    isGuest,
    login,
    signup,
    logout,
    browseAsGuest,
    updateUser,
    toggleSellerMode,
  }), [user, isGuest]);

  if (!loaded) return null;

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
