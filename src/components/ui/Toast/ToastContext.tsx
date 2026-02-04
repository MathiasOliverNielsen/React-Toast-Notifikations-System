import React, { createContext, useContext, useReducer, type ReactNode } from "react";
import type { Toast, ToastType, ToastPosition } from "./Toast";

interface ToastState {
  toasts: Toast[];
}

type ToastAction = { type: "ADD_TOAST"; payload: Toast } | { type: "REMOVE_TOAST"; payload: string };

interface ToastContextType {
  toasts: Toast[];
  addToast: (message: string, type?: ToastType, duration?: number, position?: ToastPosition) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

// Reducer til at håndtere toast state
const toastReducer = (state: ToastState, action: ToastAction): ToastState => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [...state.toasts, action.payload],
      };
    case "REMOVE_TOAST":
      return {
        ...state,
        toasts: state.toasts.filter((toast) => toast.id !== action.payload),
      };
    default:
      return state;
  }
};

// Toast Provider komponent
export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(toastReducer, { toasts: [] });

  const addToast = (
    message: string,
    type: ToastType = "success", // Default til success som bonus krav
    duration: number = 4000,
    position: ToastPosition = "top-right",
  ) => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const toast: Toast = {
      id,
      message,
      type,
      duration,
      position,
    };
    dispatch({ type: "ADD_TOAST", payload: toast });
  };

  const removeToast = (id: string) => {
    dispatch({ type: "REMOVE_TOAST", payload: id });
  };

  const value: ToastContextType = {
    toasts: state.toasts,
    addToast,
    removeToast,
  };

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};

// Custom hook til at bruge toast context
export const useToast = () => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error("useToast skal bruges inden for en ToastProvider");
  }
  return context;
};
