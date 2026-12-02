import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const steps = [
  { label: '立项准备', path: '/' },
  { label: '风险扫描', path: '/risk-scan' },
  { label: '现场执行', path: '/data-audit' },
  { label: '报告编制', path: '/report' },
  { label: '整改跟踪', path: null },
];

export const MiniWorkflowBar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const idx = steps.findIndex((s) => s.path === pathname);

  return (
    <div className="bg-white border-b px-6 py-2 flex items-center justify-center gap-1 flex-wrap">
      {steps.map((step, i) => (
        <div key={step.label} className="flex items-center gap-1">
          <button
            onClick={() => step.path && navigate(step.path)}
            disabled={!step.path}
            className={cn(
              'text-xs px-3 py-1 rounded-full transition-colors disabled:cursor-not-allowed',
              i === idx ? 'bg-blue-600 text-white shadow-sm' :
              i < idx ? 'bg-green-50 text-green-700 border border-green-200' :
              'bg-gray-100 text-gray-400 border border-gray-200'
            )}
          >
            {step.label}
          </button>
          {i < steps.length - 1 && <span className="text-gray-300 text-xs">→</span>}
        </div>
      ))}
    </div>
  );
};
