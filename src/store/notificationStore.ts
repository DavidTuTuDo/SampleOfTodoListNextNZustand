import { create } from "zustand";
import type { AlertColor } from "@mui/material";

interface Notification {
  id: string;
  message: string;
  severity: AlertColor;
  open: boolean;
}

interface NotificationState {
  notifications: Notification[];
  showNotification: (message: string, severity?: AlertColor) => void;
  closeNotification: (id: string) => void;
}

let notifCounter = 0;

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],

  showNotification: (message: string, severity: AlertColor = "info") => {
    const id = `notif-${++notifCounter}-${Date.now()}`;
    set((state) => ({
      notifications: [
        ...state.notifications,
        { id, message, severity, open: true },
      ],
    }));

    // Auto-remove after 6 seconds
    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== id),
      }));
    }, 6000);
  },

  closeNotification: (id: string) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, open: false } : n
      ),
    }));
  },
}));
