import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Link } from 'react-router-dom';

export const StageCard = ({ icon: Icon, title, desc, status, to }) => {
  const Wrapper = to ? Link : 'div';

  const styleMap = {
    completed: 'border-green-300 bg-green-50',
    'in-progress': 'border-blue-500 bg-blue-50 ring-2 ring-blue-200',
    pending: 'border-gray-200 bg-gray-50 opacity-60',
  };

  const StatusIcon = status === 'completed' ? CheckCircle2 : status === 'in-progress' ? Clock : Circle;
  const iconColor = status === 'completed' ? 'text-green-600' : status === 'in-progress' ? 'text-blue-600' : 'text-gray-400';

  return (
    <Wrapper {...(to ? { to } : {})}>
      <Card className={`p-4 w-[190px] transition-all ${to ? 'hover:shadow-lg' : ''} ${styleMap[status]}`}>
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-5 h-5 text-gray-700" />
        <StatusIcon className={`w-4 h-4 ml-auto ${iconColor}`} />
      </div>
      <h3 className="text-sm font-bold text-gray-900">{title}</h3>
      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{desc}</p>
      {status === 'in-progress' && (
        <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-blue-600 text-white">进行中</span>
      )}
      </Card>
    </Wrapper>
  );
};
