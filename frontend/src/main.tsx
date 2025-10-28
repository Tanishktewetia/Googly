
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Log page view to backend
fetch('https://googlypet.onrender.com/api/analytics/view', {
	method: 'POST',
	headers: { 'Content-Type': 'application/json' },
	body: JSON.stringify({
		page: window.location.pathname,
		user_agent: navigator.userAgent,
		referrer: document.referrer,
		ip_address: null // backend should fill this if possible
	})
});

createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<App />
	</React.StrictMode>
);
