import { useState } from 'react';
import { crawlAPI } from '../services/api';

export default function Crawl() {
  const [url, setUrl] = useState('');
  const [links, setLinks] = useState([]);

  const handleCrawl = async () => {
    const res = await crawlAPI(url);
    setLinks(res.data.links || []);
  };

  return (
    <div>
      <h2>Crawl Site</h2>

      <input value={url} onChange={(e) => setUrl(e.target.value)} />
      <button onClick={handleCrawl}>Crawl</button>

      <ul className="crawl-list">
        {links.map((link, i) => (
          <li key={i}>
            <a href={link} target="_blank" rel="noopener noreferrer">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
