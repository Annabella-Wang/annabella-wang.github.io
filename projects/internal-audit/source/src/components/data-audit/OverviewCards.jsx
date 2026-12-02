import { Repeat, AlertCircle, Link2, TrendingUp, Clock, Landmark } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const items = [
  { key: 'total', label: '异常总数', icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-50' },
  { key: 'high', label: '高风险', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
  { key: 'sampled', label: '已标记抽样', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { key: 'repeat', label: '重复交易', icon: Repeat, color: 'text-orange-600', bg: 'bg-orange-50' },
  { key: 'overseas', label: '海外异常', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
  { key: 'relation', label: '关联交易', icon: Link2, color: 'text-teal-600', bg: 'bg-teal-50' },
];

export const OverviewCards = ({ stats, isScanning, abnormals }) => {
  if (!abnormals.length && !isScanning) {
    return <div className="flex items-center justify-center h-full text-sm text-gray-400">启动分析后查看异常概览</div>;
  }

  const getValue = (key) => {
    if (key === 'repeat') return abnormals.filter(a => a.type === '重复交易').length;
    if (key === 'overseas') return abnormals.filter(a => a.overseas).length;
    if (key === 'relation') return abnormals.filter(a => a.type === '关联交易').length;
    return stats[key] || 0;
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 h-full content-start">
      {items.map(({ key, label, icon: Icon, color, bg }) => (
        <Card key={key}>
          <CardContent className="p-4 flex items-center gap-3">
            <div className={`p-2.5 rounded-lg ${bg}`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{getValue(key)}</p>
              <p className="text-xs text-gray-500">{label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
