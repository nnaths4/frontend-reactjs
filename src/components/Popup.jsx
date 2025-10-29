import React, { useEffect } from "react";
import "./popup.css";

export default function Popup({ mensaje, visible, onClose }) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000); // se cierra automáticamente en 4 segundos
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="popup">
      <div className="popup-content">
        <p>{mensaje}</p>
      </div>
    </div>
  );
}
