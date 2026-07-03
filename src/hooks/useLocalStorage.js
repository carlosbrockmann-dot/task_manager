import { useEffect, useState } from "react";

/**
 * Custom Hook, der einen State-Wert automatisch mit dem localStorage
 * synchronisiert. Verhaelt sich wie useState, persistiert den Wert aber
 * dauerhaft unter dem angegebenen Schluessel.
 *
 * Wird in der App fuer das Theme (Dark/Light) genutzt.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Speicher voll oder nicht verfuegbar -> bewusst ignorieren
    }
  }, [key, value]);

  return [value, setValue];
}
