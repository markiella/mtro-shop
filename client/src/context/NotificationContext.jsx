import React, { createContext, useCallback, useState } from 'react';

export const NotificationContext = createContext(null);

let idCounter = 0;

export function NotificationProvider({ children }) {
  const [items, setItems] = useState([]);

  const notify = useCallback((message, type = 'info') => {
    if (!message) return;
    const id = ++idCounter;
    setItems((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  }, []);

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <div className="pointer-events-none fixed top-4 right-4 z-50 space-y-2 text-xs">
        {items.map((item) => {
          const base =
            'pointer-events-auto flex items-center gap-2 rounded-xl border px-3 py-2 shadow-lg bg-black/80';
          const typeClasses =
            item.type === 'success'
              ? 'border-emerald-400/70 text-emerald-200'
              : item.type === 'error'
              ? 'border-red-400/70 text-red-200'
              : 'border-sky-400/70 text-sky-200';
          return (
            <div key={item.id} className={`${base} ${typeClasses}`}>
              <span className="text-lg">
                {item.type === 'success' ? '✅' : item.type === 'error' ? '⚠️' : 'ℹ️'}
              </span>
              <span>{item.message}</span>
            </div>
          );
        })}
      </div>
    </NotificationContext.Provider>
  );
}
