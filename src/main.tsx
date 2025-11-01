import React from 'react';
import ReactDOM from 'react-dom/client';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import App from './App.tsx';
import reportWebVitals from './utils/analytics';
import './index.css';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MantineProvider
      theme={{
        colors: {
          dark: [
            '#e0e0e0',
            '#999999',
            '#666666',
            '#444444',
            '#333333',
            '#1a1a1a',
            '#0f0f0f',
            '#0a0a0a',
            '#050505',
            '#000000',
          ],
        },
        primaryColor: 'blue',
      }}
    >
      <Notifications position="top-right" />
      <App />
    </MantineProvider>
  </React.StrictMode>
);

// Report web vitals metrics
reportWebVitals((metric) => {
  // Log metrics to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log(metric);
  }
  // In production, you can send metrics to your analytics service
  if (process.env.NODE_ENV === 'production') {
    // Example: Send to analytics
    // analytics.send({
    //   name: metric.name,
    //   value: metric.value,
    //   delta: metric.delta,
    // });
  }
});
