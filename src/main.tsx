import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { useSystemTheme } from './hooks/use-system-theme.ts';
import './index.css';

const Root = () => {
  const systemTheme = useSystemTheme();

  useEffect(() => {
    document.body.setAttribute('data-theme', systemTheme);
  }, [systemTheme]);

  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
};

createRoot(document.getElementById('root')!).render(<Root />);
