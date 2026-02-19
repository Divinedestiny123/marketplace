import { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
  type: 'order' | 'message' | 'promo' | 'system';
}

interface NotificationsContextValue {
  notifications: AppNotification[];
  unreadCount: number;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
  markAsRead: (id: string) => void;
  markAllRead: () => void;
  addNotification: (n: Omit<AppNotification, 'id' | 'read'>) => void;
}

const NotificationsContext = createContext<NotificationsContextValue | null>(null);
const NOTIFICATIONS_KEY = '@localmarket_notifications';
const NOTIF_ENABLED_KEY = '@localmarket_notif_enabled';

const defaultNotifications: AppNotification[] = [
  { id: 'n1', title: 'New offer received', body: 'Sarah Jenkins sent you an offer of $135 for Vintage Film Camera', timestamp: '2 min ago', read: false, type: 'order' },
  { id: 'n2', title: 'Price drop alert', body: 'Sony XM4 Headphones price dropped to $195', timestamp: '1 hour ago', read: false, type: 'promo' },
  { id: 'n3', title: 'New message', body: 'Marcus Thompson sent you a message about Mechanical Keyboard', timestamp: '3 hours ago', read: true, type: 'message' },
  { id: 'n4', title: 'Order confirmed', body: 'Your order for Vintage Denim Jacket has been confirmed', timestamp: 'Yesterday', read: true, type: 'order' },
  { id: 'n5', title: 'Welcome to LocalMarket', body: 'Start browsing local deals in your neighborhood!', timestamp: '2 days ago', read: true, type: 'system' },
];

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [notificationsEnabled, setNotificationsEnabledState] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(NOTIFICATIONS_KEY),
      AsyncStorage.getItem(NOTIF_ENABLED_KEY),
    ]).then(([stored, enabled]) => {
      setNotifications(stored ? JSON.parse(stored) : defaultNotifications);
      if (enabled !== null) setNotificationsEnabledState(enabled === 'true');
      setLoaded(true);
    });
  }, []);

  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);

  const setNotificationsEnabled = useCallback((enabled: boolean) => {
    setNotificationsEnabledState(enabled);
    AsyncStorage.setItem(NOTIF_ENABLED_KEY, String(enabled));
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) => {
      const next = prev.map((n) => (n.id === id ? { ...n, read: true } : n));
      AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const addNotification = useCallback((n: Omit<AppNotification, 'id' | 'read'>) => {
    const newNotif: AppNotification = { ...n, id: Date.now().toString(), read: false };
    setNotifications((prev) => {
      const next = [newNotif, ...prev];
      AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo(() => ({
    notifications, unreadCount, notificationsEnabled, setNotificationsEnabled, markAsRead, markAllRead, addNotification,
  }), [notifications, unreadCount, notificationsEnabled, setNotificationsEnabled, markAsRead, markAllRead, addNotification]);

  if (!loaded) return null;

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (!context) throw new Error('useNotifications must be used within NotificationsProvider');
  return context;
}
