import { FileInput, Shield, BarChart3, FileText, CheckSquare } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { StageCard } from './StageCard';

const stages = [
  { id: 'prepare', title: '立项准备', desc: '收集业务制度、台账、文档', icon: FileInput, status: 'completed', to: '/' },
  { id: 'risk', title: '风险扫描', desc: 'AI研读流程，识别控制缺陷', icon: Shield, status: 'in-progress', to: '/risk-scan' },
  { id: 'field', title: '现场执行', desc: '数据分析与异常排查', icon: BarChart3, status: 'pending', to: '/data-audit' },
  { id: 'report', title: '报告编制', desc: '自动生成审计报告初稿', icon: FileText, status: 'pending', to: '/report' },
  { id: 'track', title: '整改跟踪', desc: '整改进度监控与复验', icon: CheckSquare, status: 'pending', to: null },
];

export const WorkflowTimeline = () => (
  <div className="flex flex-wrap items-center justify-center gap-2 py-6">
    {stages.map((s, i) => (
      <div key={s.id} className="flex items-center gap-2">
        <StageCard {...s} />
        {i < stages.length - 1 && <ChevronRight className="w-5 h-5 text-gray-300 hidden sm:block" />}
      </div>
    ))}
  </div>
);
