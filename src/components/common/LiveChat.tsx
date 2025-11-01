import { useEffect } from 'react';

declare global {
  interface Window {
    $crisp: any;
    CRISP_WEBSITE_ID: string;
  }
}

export const LiveChat = () => {
  useEffect(() => {
    // Initialize Crisp chat
    window.$crisp = [];
    window.CRISP_WEBSITE_ID = 'YOUR_CRISP_WEBSITE_ID'; // Replace with your actual Crisp Website ID

    // Load Crisp script
    (function () {
      const d = document;
      const s = d.createElement('script');
      s.src = 'https://client.crisp.chat/l.js';
      s.async = true;
      d.getElementsByTagName('head')[0].appendChild(s);
    })();

    // Configure Crisp
    window.$crisp.push(['safe', true]); // Enable safe mode
    window.$crisp.push(['do', 'chat:hide']); // Hide chat on load
    window.$crisp.push([
      'on',
      'chat:closed',
      () => {
        // Handle chat close
      },
    ]);

    return () => {
      // Cleanup if needed
      const scriptElement = document.querySelector('script[src="https://client.crisp.chat/l.js"]');
      if (scriptElement) {
        scriptElement.remove();
      }
    };
  }, []);

  return null; // This component doesn't render anything visible
};
