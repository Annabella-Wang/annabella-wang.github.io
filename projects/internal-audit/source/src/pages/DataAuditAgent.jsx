import { useDataAudit } from '@/hooks/useDataAudit';
import { DataAuditHeader } from '@/components/data-audit/DataAuditHeader';
import { DataSourcePanel } from '@/components/data-audit/DataSourcePanel';
import { AuditTabs } from '@/components/data-audit/AuditTabs';
import { AgentLogSidebar } from '@/components/data-audit/AgentLogSidebar';
import { MiniWorkflowBar } from '@/components/workflow/MiniWorkflowBar';

const DataAuditAgent = () => {
  const audit = useDataAudit();
  return (
    <div className="min-h-screen bg-gray-50">
      <DataAuditHeader isScanning={audit.isScanning} progress={audit.progress} startScan={audit.startScan} />
      <MiniWorkflowBar />
      <div className="max-w-[1600px] mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-3"><DataSourcePanel sources={audit.sources} isScanning={audit.isScanning} /></div>
        <div className="lg:col-span-6">
          <AuditTabs
            activeTab={audit.activeTab}
            setActiveTab={audit.setActiveTab}
            abnormals={audit.abnormals}
            overseasDocs={audit.overseasDocs}
            isScanning={audit.isScanning}
            stats={audit.stats}
            toggleSample={audit.toggleSample}
          />
        </div>
        <div className="lg:col-span-3"><AgentLogSidebar logs={audit.logs} abnormals={audit.abnormals} isScanning={audit.isScanning} /></div>
      </div>
    </div>
  );
};

export default DataAuditAgent;
