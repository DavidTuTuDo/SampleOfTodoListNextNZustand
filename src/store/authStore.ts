import { create } from "zustand";
import {
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import {
  createDocument,
  readDocuments,
  readDocument,
  updateDocument,
} from "@/lib/dataConnectHelper";
import { useLoadingStore } from "./loadingStore";

export interface AppUser {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: "user" | "admin";
  isActive: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
  firstTaskCreated?: boolean;
}

interface AuthState {
  user: User | null;
  appUser: AppUser | null;
  isInitialized: boolean;
  isLoading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  initAuth: () => () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  appUser: null,
  isInitialized: false,
  isLoading: true,

  signInWithGoogle: async () => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;

      // Check if user exists in Firestore
      const existingUsers = await readDocuments<AppUser>("users", {
        filters: [{ field: "uid", operator: "==", value: firebaseUser.uid }],
      });

      let appUser: AppUser;

      if (existingUsers.length === 0) {
        // New user - create record
        const docId = await createDocument("users", {
          uid: firebaseUser.uid,
          email: firebaseUser.email ?? "",
          displayName: firebaseUser.displayName ?? "",
          photoURL: firebaseUser.photoURL ?? "",
          role: "user",
          isActive: true,
          firstTaskCreated: false,
        });

        appUser = {
          id: docId,
          uid: firebaseUser.uid,
          email: firebaseUser.email ?? "",
          displayName: firebaseUser.displayName ?? "",
          photoURL: firebaseUser.photoURL ?? "",
          role: "user",
          isActive: true,
          firstTaskCreated: false,
        };

        // Send welcome email notification
        try {
          await fetch("/api/email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: "welcome",
              to: firebaseUser.email,
              userName: firebaseUser.displayName,
            }),
          });
        } catch {
          console.warn("Failed to send welcome email");
        }
      } else {
        appUser = existingUsers[0];
        // Update last login info
        await updateDocument("users", appUser.id, {
          displayName: firebaseUser.displayName ?? appUser.displayName,
          photoURL: firebaseUser.photoURL ?? appUser.photoURL,
        });
      }

      set({ user: firebaseUser, appUser });
    } finally {
      stopLoading();
    }
  },

  signOut: async () => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      await firebaseSignOut(auth);
      set({ user: null, appUser: null });
    } finally {
      stopLoading();
    }
  },

  initAuth: () => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const { startLoading, stopLoading } = useLoadingStore.getState();
        startLoading();
        try {
          const existingUsers = await readDocuments<AppUser>("users", {
            filters: [{ field: "uid", operator: "==", value: firebaseUser.uid }],
          });
          if (existingUsers.length > 0) {
            set({ user: firebaseUser, appUser: existingUsers[0], isInitialized: true, isLoading: false });
          } else {
            set({ user: firebaseUser, appUser: null, isInitialized: true, isLoading: false });
          }
        } catch {
          set({ user: firebaseUser, appUser: null, isInitialized: true, isLoading: false });
        } finally {
          stopLoading();
        }
      } else {
        set({ user: null, appUser: null, isInitialized: true, isLoading: false });
      }
    });
    return unsubscribe;
  },
}));
