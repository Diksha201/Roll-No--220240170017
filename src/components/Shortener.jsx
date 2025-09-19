import React, { useState } from 'react';

const Shortener = () => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState('');
  const [urls, setUrls] = useState(() => {
    const storedUrls = localStorage.getItem('urls');
    return storedUrls ? JSON.parse(storedUrls) : [];
  });

  const handleShorten = () => {
    const shortenedUrlCode = Math.random().toString(36).substr(2, 6);
    const newUrl = { originalUrl, shortenedUrl: shortenedUrlCode, clicks: 0 };
    setUrls([...urls, newUrl]);
    localStorage.setItem('urls', JSON.stringify([...urls, newUrl]));
    setShortenedUrl(`${window.location.href}${shortenedUrlCode}`);
  };

  return (
    <div>
      <input
        type="text"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
        placeholder="Enter URL"
      />
      <button onClick={handleShorten}>Shorten</button>
      {shortenedUrl && (
        <p>
          Shortened URL: <a href={shortenedUrl}>{shortenedUrl}</a>
        </p>
      )}
    </div>
  );
};

export default Shortener;