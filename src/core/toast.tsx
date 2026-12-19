import { createContext, useCallback, useContext, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { IconCheck } from '../components/Icons';

interface Toast {
  id: number;
  message: string;
  kind: 'ok' | 'info';
}

const ToastContext = createContext<{ push: (message: string, kind?: Toast['kind']) => void }>({
  push: () => {},
});

export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const idRef = useRef(1);

  const push = useCallback((message: string, kind: Toast['kind'] = 'ok') => {
    const id = idRef.current++;
    setItems((s) => [...s, { id, message, kind }]);
    window.setTimeout(() => {
      setItems((s) => s.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="toast-wrap" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={`toast ${t.kind}`}>
            <IconCheck size={15} />
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}