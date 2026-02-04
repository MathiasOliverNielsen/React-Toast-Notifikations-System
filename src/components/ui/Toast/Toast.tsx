import React, { useEffect, useRef } from "react";
import styles from "./Toast.module.scss";

export type ToastType = "success" | "error" | "warning";
export type ToastPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right" | "top-center" | "bottom-center";

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
  position?: ToastPosition;
}

interface ToastProps {
  toast: Toast;
  onRemove: (id: string) => void;
}

const ToastComponent = ({ toast, onRemove }: ToastProps) => {
  const timeoutRef = useRef<number | null>(null);
  const toastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animation indgang
    if (toastRef.current) {
      toastRef.current.classList.add(styles.slideIn);
    }

    // Auto-remove efter duration
    const duration = toast.duration || 4000;
    timeoutRef.current = window.setTimeout(() => {
      handleRemove();
    }, duration);

    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [toast.id]);

  const handleRemove = () => {
    if (toastRef.current) {
      toastRef.current.classList.add(styles.slideOut);
      setTimeout(() => {
        onRemove(toast.id);
      }, 300); // Match animation duration
    }
  };

  const getIconByType = () => {
    switch (toast.type) {
      case "success":
        return "OK";
      case "error":
        return "X";
      case "warning":
        return "!";
      default:
        return "OK";
    }
  };

  return (
    <div ref={toastRef} className={`${styles.toast} ${styles[toast.type]}`} onClick={handleRemove}>
      <div className={styles.icon}>{getIconByType()}</div>
      <div className={styles.message}>{toast.message}</div>
      <button className={styles.closeButton} onClick={handleRemove} aria-label="Luk notifikation">
        X
      </button>
    </div>
  );
};

export default ToastComponent;
