import React from 'react';

const Analytics = ({ urls }) => {
  const totalClicks = urls.reduce((acc, url) => acc + url.clicks, 0);

  return (
    <div>
      <h2>Analytics</h2>
      <p>Total Clicks: {totalClicks}</p>
      <ul>
        {urls.map((url, index) => (
          <li key={index}>
            <p>Original URL: {url.originalUrl}</p>
            <p>Shortened URL: {window.location.href}{url.shortenedUrl}</p>
            <p>Clicks: {url.clicks}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Analytics;