import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutDashboard, List, ClipboardCheck, Globe } from 'lucide-react';
import { OverviewCards } from './OverviewCards';
import { AbnormalListTab } from './AbnormalListTab';
import { SamplingListTab } from './SamplingListTab';
import { OverseasDocTab } from './OverseasDocTab';

export const AuditTabs = ({ activeTab, setActiveTab, abnormals, overseasDocs, isScanning, stats, toggleSample }) => (
  <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
    <TabsList className="grid w-full grid-cols-4">
      <TabsTrigger value="overview" className="gap-1 text-xs"><LayoutDashboard className="w-3.5 h-3.5" />异常概览</TabsTrigger>
      <TabsTrigger value="list" className="gap-1 text-xs"><List className="w-3.5 h-3.5" />异常清单</TabsTrigger>
      <TabsTrigger value="sampling" className="gap-1 text-xs"><ClipboardCheck className="w-3.5 h-3.5" />抽样清单</TabsTrigger>
      <TabsTrigger value="overseas" className="gap-1 text-xs"><Globe className="w-3.5 h-3.5" />海外单据</TabsTrigger>
    </TabsList>
    <div className="mt-3 flex-1 min-h-[480px] bg-white rounded-lg border p-4">
      <TabsContent value="overview" className="mt-0 h-full"><OverviewCards stats={stats} isScanning={isScanning} abnormals={abnormals} /></TabsContent>
      <TabsContent value="list" className="mt-0 h-full"><AbnormalListTab abnormals={abnormals} isScanning={isScanning} toggleSample={toggleSample} /></TabsContent>
      <TabsContent value="sampling" className="mt-0 h-full"><SamplingListTab abnormals={abnormals} isScanning={isScanning} /></TabsContent>
      <TabsContent value="overseas" className="mt-0 h-full"><OverseasDocTab docs={overseasDocs} isScanning={isScanning} /></TabsContent>
    </div>
  </Tabs>
);
