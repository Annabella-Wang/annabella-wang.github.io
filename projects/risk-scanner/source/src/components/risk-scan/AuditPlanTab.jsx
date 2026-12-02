import { Target, MapPin, Focus, ClipboardList, Clock } from 'lucide-react';
import { PlanSection } from './PlanSection';

export const AuditPlanTab = ({ plan, isScanning }) => {
  if (!plan && !isScanning) {
    return <div className="flex items-center justify-center h-full text-sm text-gray-400">启动扫描后生成审计方案</div>;
  }

  return (
    <div className="space-y-4 overflow-auto h-full pr-1">
      <PlanSection icon={Target} title="审计目标" content={plan?.objective} />
      <PlanSection icon={MapPin} title="审计范围" content={plan?.scope} />
      <PlanSection icon={Focus} title="审计重点" list={plan?.focus} />
      <PlanSection icon={ClipboardList} title="推荐程序" list={plan?.procedures} />
      <PlanSection icon={Clock} title="时间计划" content={plan?.schedule} />
    </div>
  );
};
