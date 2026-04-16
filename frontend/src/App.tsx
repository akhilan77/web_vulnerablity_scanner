import { useState } from 'react';

import Crawl from './pages/crawl';
import Report from './pages/report';
import Scan from './pages/scan';

type Tab = 'scan' | 'crawl' | 'report';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('scan');

  const renderPage = () => {
    switch (activeTab) {
      case 'scan':
        return <Scan />;
      case 'crawl':
        return <Crawl />;
      case 'report':
        return <Report />;
      default:
        return <Scan />;
    }
  };

  const getBtnStyle = (tab: Tab) =>
    `px-4 py-2 rounded ${activeTab === tab ? 'bg-blue-600 text-white' : 'bg-gray-200 text-black'}`;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">🛡️ Vulnerability Scanner</h1>

      {/* Navigation */}
      <div className="flex justify-center gap-4 mb-6">
        <button onClick={() => setActiveTab('scan')} className={getBtnStyle('scan')}>
          Scan
        </button>

        <button onClick={() => setActiveTab('crawl')} className={getBtnStyle('crawl')}>
          Crawl
        </button>

        <button onClick={() => setActiveTab('report')} className={getBtnStyle('report')}>
          Report
        </button>
      </div>

      {/* Page Content */}
      <div className="bg-white p-6 rounded shadow max-w-3xl mx-auto">{renderPage()}</div>
    </div>
  );
}

export default App;
