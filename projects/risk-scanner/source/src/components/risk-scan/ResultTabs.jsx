import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GitBranch, List, BarChart3, FileCheck } from 'lucide-react';
import { ProcessFlowTab } from './ProcessFlowTab';
import { RiskListTab } from './RiskListTab';
import { BenchmarkTab } from './BenchmarkTab';
import { AuditPlanTab } from './AuditPlanTab';

export const ResultTabs = ({ activeTab, setActiveTab, results, isScanning }) => (
  <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
    <TabsList className="grid w-full grid-cols-4">
      <TabsTrigger value="process" className="gap-1 text-xs"><GitBranch className="w-3.5 h-3.5" />流程分析</TabsTrigger>
      <TabsTrigger value="risks" className="gap-1 text-xs"><List className="w-3.5 h-3.5" />风险清单</TabsTrigger>
      <TabsTrigger value="benchmark" className="gap-1 text-xs"><BarChart3 className="w-3.5 h-3.5" />行业对标</TabsTrigger>
      <TabsTrigger value="plan" className="gap-1 text-xs"><FileCheck className="w-3.5 h-3.5" />审计方案</TabsTrigger>
    </TabsList>
    <div className="mt-3 flex-1 min-h-[480px] bg-white rounded-lg border p-4">
      <TabsContent value="process" className="mt-0 h-full"><ProcessFlowTab nodes={results?.processNodes} isScanning={isScanning} /></TabsContent>
      <TabsContent value="risks" className="mt-0 h-full"><RiskListTab risks={results?.risks} isScanning={isScanning} /></TabsContent>
      <TabsContent value="benchmark" className="mt-0 h-full"><BenchmarkTab benchmarks={results?.benchmarks} isScanning={isScanning} /></TabsContent>
      <TabsContent value="plan" className="mt-0 h-full"><AuditPlanTab plan={results?.auditPlan} isScanning={isScanning} /></TabsContent>
    </div>
  </Tabs>
);
