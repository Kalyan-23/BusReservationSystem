import { useEffect, useRef } from 'react';
import { legacyMarkup } from './legacyMarkup.js';
import legacyScript from './legacyApp.js?raw';

function App() {
  const mounted = useRef(false);

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;

    window.__GT_API_BASE__ = import.meta.env.VITE_API_BASE_URL || '/api';

    const script = document.createElement('script');
    script.textContent = legacyScript;
    document.body.appendChild(script);

    window.dispatchEvent(new Event('load'));

    return () => {
      script.remove();
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: legacyMarkup }} />;
}

export default App;
