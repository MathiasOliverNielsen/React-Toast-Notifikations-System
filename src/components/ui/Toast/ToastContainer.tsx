import React from "react";
import { createPortal } from "react-dom";
import ToastComponent from "./Toast";
import { useToast } from "./ToastContext";
import type { ToastPosition } from "./Toast";
import styles from "./ToastContainer.module.scss";

const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  // Grupper toasts efter position for stacking
  const toastsByPosition = toasts.reduce(
    (acc, toast) => {
      const position = toast.position || "top-right";
      if (!acc[position]) {
        acc[position] = [];
      }
      acc[position].push(toast);
      return acc;
    },
    {} as Record<ToastPosition, typeof toasts>,
  );

  const getPositionStyles = (position: ToastPosition) => {
    switch (position) {
      case "top-left":
        return `${styles.container} ${styles.topLeft}`;
      case "top-right":
        return `${styles.container} ${styles.topRight}`;
      case "top-center":
        return `${styles.container} ${styles.topCenter}`;
      case "bottom-left":
        return `${styles.container} ${styles.bottomLeft}`;
      case "bottom-right":
        return `${styles.container} ${styles.bottomRight}`;
      case "bottom-center":
        return `${styles.container} ${styles.bottomCenter}`;
      default:
        return `${styles.container} ${styles.topRight}`;
    }
  };

  // Render kun hvis der er toasts
  if (toasts.length === 0) return null;

  return createPortal(
    <>
      {Object.entries(toastsByPosition).map(([position, positionToasts]) => (
        <div key={position} className={getPositionStyles(position as ToastPosition)}>
          {positionToasts.map((toast) => (
            <ToastComponent key={toast.id} toast={toast} onRemove={removeToast} />
          ))}
        </div>
      ))}
    </>,
    document.body,
  );
};

export default ToastContainer;
