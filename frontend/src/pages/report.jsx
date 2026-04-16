import { useState } from 'react';
import { reportAPI } from '../services/api';

export default function Report() {
  const [url, setUrl] = useState('');
  const [report, setReport] = useState(null);

  const handleReport = async () => {
    const res = await reportAPI(url);
    setReport(res.data);
  };

  return (
    <div>
      <h2>Full Report</h2>

      <input value={url} onChange={(e) => setUrl(e.target.value)} />
      <button onClick={handleReport}>Generate</button>

      <pre>{JSON.stringify(report, null, 2)}</pre>
    </div>
  );
}
