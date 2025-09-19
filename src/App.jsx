import React, { useState, useEffect } from 'react';
import Shortener from './components/Shortener';
import Analytics from './components/Analytics';

const App = () => {
  const [urls, setUrls] = useState(() => {
    const storedUrls = localStorage.getItem('urls');
    return storedUrls ? JSON.parse(storedUrls) : [];
  });

  useEffect(() => {
    const handleRouteChange = () => {
      const shortenedUrlCode = window.location.pathname.substring(1);
      const url = urls.find((url) => url.shortenedUrl === shortenedUrlCode);
      if (url) {
        url.clicks++;
        setUrls([...urls.filter((u) => u !== url), url]);
        localStorage.setItem('urls', JSON.stringify([...urls.filter((u) => u !== url), url]));
        window.location.href = url.originalUrl;
      }
    };
    handleRouteChange();
  }, [urls]);

  return (
    <div>
      <Shortener urls={urls} setUrls={setUrls} />
      <Analytics urls={urls} />
    </div>
  );
};

export default App;

