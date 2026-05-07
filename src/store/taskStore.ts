import { create } from "zustand";
import {
  createDocument,
  readDocuments,
  updateDocument,
  deleteDocument,
  QueryFilter,
} from "@/lib/dataConnectHelper";
import { useLoadingStore } from "./loadingStore";
import { useNotificationStore } from "./notificationStore";

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  userId: string;
  userEmail: string;
  userName: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

interface TaskState {
  tasks: Task[];
  historyTasks: Task[];
  searchResults: Task[];
  currentTask: Task | null;

  // Actions
  fetchPendingTasks: (userId: string) => Promise<void>;
  fetchHistoryTasks: (userId: string) => Promise<void>;
  searchTasks: (userId: string, filters: QueryFilter[]) => Promise<void>;
  addTask: (task: Omit<Task, "id" | "completed" | "createdAt" | "updatedAt">) => Promise<string>;
  completeTask: (taskId: string, task: Task) => Promise<void>;
  uncompleteTask: (taskId: string) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  clearSearchResults: () => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  historyTasks: [],
  searchResults: [],
  currentTask: null,

  fetchPendingTasks: async (userId: string) => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      const tasks = await readDocuments<Task>("tasks", {
        filters: [
          { field: "userId", operator: "==", value: userId },
          { field: "completed", operator: "==", value: false },
        ],
        orders: [{ field: "createdAt", direction: "desc" }],
      });
      set({ tasks });
    } finally {
      stopLoading();
    }
  },

  fetchHistoryTasks: async (userId: string) => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      const historyTasks = await readDocuments<Task>("tasks", {
        filters: [
          { field: "userId", operator: "==", value: userId },
          { field: "completed", operator: "==", value: true },
        ],
        orders: [{ field: "updatedAt", direction: "desc" }],
      });
      set({ historyTasks });
    } finally {
      stopLoading();
    }
  },

  searchTasks: async (userId: string, filters: QueryFilter[]) => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      const allFilters: QueryFilter[] = [
        { field: "userId", operator: "==", value: userId },
        ...filters,
      ];
      const searchResults = await readDocuments<Task>("tasks", {
        filters: allFilters,
        orders: [{ field: "createdAt", direction: "desc" }],
      });
      set({ searchResults });
    } finally {
      stopLoading();
    }
  },

  addTask: async (taskData) => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    const { showNotification } = useNotificationStore.getState();
    startLoading();
    try {
      const docId = await createDocument("tasks", {
        ...taskData,
        completed: false,
      });

      // Notify admin about new task
      showNotification(
        `📝 ${taskData.userName} 新增了任務：「${taskData.title}」`,
        "info"
      );

      // Send email notification if first task
      try {
        await fetch("/api/email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "first-task",
            to: taskData.userEmail,
            userName: taskData.userName,
            taskTitle: taskData.title,
            userId: taskData.userId,
          }),
        });
      } catch {
        console.warn("Failed to send first-task email");
      }

      return docId;
    } finally {
      stopLoading();
    }
  },

  completeTask: async (taskId: string, task: Task) => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    const { showNotification } = useNotificationStore.getState();
    startLoading();
    try {
      await updateDocument("tasks", taskId, { completed: true });

      // Update local state
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== taskId),
      }));

      showNotification(
        `✅ ${task.userName} 完成了任務：「${task.title}」`,
        "success"
      );
    } finally {
      stopLoading();
    }
  },

  uncompleteTask: async (taskId: string) => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      await updateDocument("tasks", taskId, { completed: false });
      set((state) => ({
        historyTasks: state.historyTasks.filter((t) => t.id !== taskId),
      }));
    } finally {
      stopLoading();
    }
  },

  deleteTask: async (taskId: string) => {
    const { startLoading, stopLoading } = useLoadingStore.getState();
    startLoading();
    try {
      await deleteDocument("tasks", taskId);
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== taskId),
        historyTasks: state.historyTasks.filter((t) => t.id !== taskId),
        searchResults: state.searchResults.filter((t) => t.id !== taskId),
      }));
    } finally {
      stopLoading();
    }
  },

  clearSearchResults: () => set({ searchResults: [] }),
}));
