import { useState } from 'react';
import { scanAPI } from '../services/api';

export default function Scan() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);

  const handleScan = async () => {
    const res = await scanAPI(url);
    setResult(res.data);
  };

  return (
    <div>
      <h2>Scan XSS</h2>

      <input value={url} onChange={(e) => setUrl(e.target.value)} />
      <button onClick={handleScan}>Scan</button>

      <pre>{JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}
