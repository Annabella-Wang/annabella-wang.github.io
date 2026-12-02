import { TrendingUp, TrendingDown } from 'lucide-react';

const PriceHeader = ({ latest, change, changePercent }) => {
  const isUp = change >= 0;
  const color = isUp ? 'text-red-500' : 'text-green-500';
  const Icon = isUp ? TrendingUp : TrendingDown;

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-white rounded-lg shadow-sm border">
      <div>
        <h1 className="text-lg font-bold text-gray-900">示例科技股</h1>
        <p className="text-xs text-gray-500">TECH001 · 模拟行情</p>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-gray-900">{latest.close.toFixed(2)}</span>
        <span className={`flex items-center text-sm font-semibold ${color}`}>
          <Icon className="w-4 h-4 mr-1" />
          {isUp ? '+' : ''}{change.toFixed(2)} ({isUp ? '+' : ''}{changePercent.toFixed(2)}%)
        </span>
      </div>
    </div>
  );
};

export default PriceHeader;
