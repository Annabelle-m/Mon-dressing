import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from '@/app/App';
import '@/core/theme/tokens.css';
import '@/core/theme/global.css';
import { CURRENT_LANGUAGE } from '@/core/i18n/current';
import { initTheme } from '@/core/theme/theme';

initTheme();
document.documentElement.lang = CURRENT_LANGUAGE;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
