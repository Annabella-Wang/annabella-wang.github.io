import { useRiskScan } from '@/hooks/useRiskScan';
import { ScanHeader } from '@/components/risk-scan/ScanHeader';
import { SourcePanel } from '@/components/risk-scan/SourcePanel';
import { ResultTabs } from '@/components/risk-scan/ResultTabs';
import { AgentSidebar } from '@/components/risk-scan/AgentSidebar';

const Index = () => {
  const scan = useRiskScan();

  return (
    <div className="min-h-screen bg-gray-50">
      <ScanHeader isScanning={scan.isScanning} progress={scan.progress} startScan={scan.startScan} />
      <div className="max-w-[1600px] mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-3">
          <SourcePanel sources={scan.sources} isScanning={scan.isScanning} />
        </div>
        <div className="lg:col-span-6">
          <ResultTabs
            activeTab={scan.activeTab}
            setActiveTab={scan.setActiveTab}
            results={scan.results}
            isScanning={scan.isScanning}
          />
        </div>
        <div className="lg:col-span-3">
          <AgentSidebar logs={scan.logs} results={scan.results} isScanning={scan.isScanning} />
        </div>
      </div>
    </div>
  );
};

export default Index;
