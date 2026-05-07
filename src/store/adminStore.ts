import { create } from "zustand";
import {
  readDocuments,
  updateDocument,
  deleteDocument,
  createDocument,
} from "@/lib/dataConnectHelper";
import { useLoadingStore } from "./loadingStore";
import type { AppUser } from "./authStore";

interface AdminState {
  users: AppUser[];
  fetchAllUsers: () => Promise<void>;
  updateUser: (userId: string, data: Partial<AppUser>) => Promise<void>;
  deleteUser: (userId: string) => Promise<void>;
  createUser: (data: Omit<AppUser, "id">) => Promise<string>;
}

export const useAdminStore = create<AdminState>((set) => ({
  users: [],

  fetchAllUsers: async () => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      const users = await readDocuments<AppUser>("users", {
        orders: [{ field: "createdAt", direction: "desc" }],
      });
      set({ users });
    } finally {
      stopLoading();
    }
  },

  updateUser: async (userId: string, data: Partial<AppUser>) => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      await updateDocument("users", userId, data as Record<string, unknown>);
      set((state) => ({
        users: state.users.map((u) =>
          u.id === userId ? { ...u, ...data } : u
        ),
      }));
    } finally {
      stopLoading();
    }
  },

  deleteUser: async (userId: string) => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      await deleteDocument("users", userId);
      set((state) => ({
        users: state.users.filter((u) => u.id !== userId),
      }));
    } finally {
      stopLoading();
    }
  },

  createUser: async (data: Omit<AppUser, "id">) => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      const docId = await createDocument("users", data as Record<string, unknown>);
      const newUser: AppUser = { ...data, id: docId };
      set((state) => ({
        users: [newUser, ...state.users],
      }));
      return docId;
    } finally {
      stopLoading();
    }
  },
}));
