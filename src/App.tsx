import React from "react";
import "./App.css";
import { ToastProvider, useToast, ToastContainer } from "./components/ui/Toast";
import type { ToastPosition } from "./components/ui/Toast";

// Demo komponent der bruger toast hook
const ToastDemo = () => {
  const { addToast } = useToast();

  const handleSuccessToast = () => {
    addToast("Handling gennemført succesfuldt!", "success", 4000, "top-right");
  };

  const handleErrorToast = () => {
    addToast("Der opstod en fejl under behandlingen", "error", 5000, "top-right");
  };

  const handleWarningToast = () => {
    addToast("Advarsel: Dette kræver din opmærksomhed", "warning", 6000, "top-right");
  };

  const handleCustomPosition = (position: ToastPosition) => {
    addToast(`Toast fra ${position} position`, "success", 3000, position);
  };

  const handleMultipleToasts = () => {
    addToast("Første toast i serien", "success", 4000, "bottom-right");
    setTimeout(() => {
      addToast("Anden toast - de stacker!", "warning", 4000, "bottom-right");
    }, 500);
    setTimeout(() => {
      addToast("Tredje toast i stakken", "error", 4000, "bottom-right");
    }, 1000);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>React Toast Notifikations-System</h1>
        <p>Klik på knapperne herunder for at teste forskellige toast typer:</p>
      </header>

      <main className="demo-section">
        <section className="toast-types">
          <h2>Toast Typer</h2>
          <div className="button-group">
            <button onClick={handleSuccessToast} className="btn btn-success">
              Success Toast (Standard)
            </button>
            <button onClick={handleErrorToast} className="btn btn-error">
              Error Toast
            </button>
            <button onClick={handleWarningToast} className="btn btn-warning">
              Warning Toast
            </button>
          </div>
        </section>

        <section className="toast-positions">
          <h2>Toast Positioner</h2>
          <div className="position-grid">
            <button onClick={() => handleCustomPosition("top-left")} className="btn">
              Top Left
            </button>
            <button onClick={() => handleCustomPosition("top-center")} className="btn">
              Top Center
            </button>
            <button onClick={() => handleCustomPosition("top-right")} className="btn">
              Top Right
            </button>
            <button onClick={() => handleCustomPosition("bottom-left")} className="btn">
              Bottom Left
            </button>
            <button onClick={() => handleCustomPosition("bottom-center")} className="btn">
              Bottom Center
            </button>
            <button onClick={() => handleCustomPosition("bottom-right")} className="btn">
              Bottom Right
            </button>
          </div>
        </section>

        <section className="toast-stacking">
          <h2>Toast Stacking</h2>
          <button onClick={handleMultipleToasts} className="btn btn-special">
            Vis Multiple Toasts (Stacking)
          </button>
        </section>

        <section className="features">
          <h2>Implementerede Features</h2>
          <ul>
            <li>Custom besked parameter</li>
            <li>Automatisk forsvinding efter X sekunder</li>
            <li>Tre typer: Success (grøn), Error (rød), Warning (gul)</li>
            <li>
              <strong>Bonus:</strong> Vælgbar position
            </li>
            <li>
              <strong>Bonus:</strong> Default success type
            </li>
            <li>
              <strong>Bonus:</strong> Toast stacking
            </li>
            <li>Animationer og hover effekter</li>
            <li>Responsiv design</li>
            <li>SCSS moduler for styling</li>
          </ul>
        </section>
      </main>
    </div>
  );
};

function App() {
  return (
    <ToastProvider>
      <ToastDemo />
      <ToastContainer />
    </ToastProvider>
  );
}

export default App;
