import { create } from "zustand";

interface LoadingState {
  /** Reference count of active loading operations */
  refCount: number;
  /** Whether the global loading indicator should be visible */
  isLoading: boolean;
  /** Increment the reference count (show loading) */
  startLoading: () => void;
  /** Decrement the reference count (hide loading when all done) */
  stopLoading: () => void;
}

export const useLoadingStore = create<LoadingState>((set, get) => ({
  refCount: 0,
  isLoading: false,

  startLoading: () => {
    const next = get().refCount + 1;
    set({ refCount: next, isLoading: next > 0 });
  },

  stopLoading: () => {
    const next = Math.max(0, get().refCount - 1);
    set({ refCount: next, isLoading: next > 0 });
  },
}));
