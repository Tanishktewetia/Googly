import { jsx as _jsx } from "react/jsx-runtime";
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import './styles/googly.css';
const API_URL = import.meta.env?.VITE_API_URL || 'https://googlypet.onrender.com';
// Log page view to backend
fetch(`${API_URL}/api/analytics/view`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        page: window.location.pathname,
        user_agent: navigator.userAgent,
        referrer: document.referrer,
        ip_address: null // backend should fill this if possible
    })
});
createRoot(document.getElementById('root')).render(_jsx(React.StrictMode, { children: _jsx(App, {}) }));
