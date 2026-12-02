import { useStockData } from '@/hooks/useStockData';
import PriceHeader from '@/components/PriceHeader';
import StockChart from '@/components/StockChart';
import { Card, CardContent } from '@/components/ui/card';
import { Activity, BarChart3, TrendingUp } from 'lucide-react';

const Index = () => {
  const { data, mas, latest, change, changePercent } = useStockData(180);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4">
        <PriceHeader latest={latest} change={change} changePercent={changePercent} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-0 pt-4">
                <div className="px-4 pb-2 flex items-center gap-2 text-sm text-gray-600">
                  <BarChart3 className="w-4 h-4" />
                  <span className="font-medium">K线走势图</span>
                  <span className="text-xs text-gray-400 ml-2">MA5 MA10 MA20 MA60</span>
                </div>
                <StockChart data={data} mas={mas} />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  模拟行情
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    { label: '开盘价', key: 'open' },
                    { label: '最高价', key: 'high' },
                    { label: '最低价', key: 'low' },
                    { label: '收盘价', key: 'close' },
                  ].map(item => (
                    <div key={item.key} className="flex justify-between">
                      <span className="text-gray-500">{item.label}</span>
                      <span className="font-medium">{latest[item.key].toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between">
                    <span className="text-gray-500">成交量</span>
                    <span className="font-medium">{(latest.volume / 10000).toFixed(2)}万</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  均线指标
                </h3>
                <div className="space-y-2 text-sm">
                  {mas.map(ma => {
                    const val = ma.data[ma.data.length - 1]?.value;
                    return (
                      <div key={ma.period} className="flex justify-between">
                        <span className="text-gray-500">MA{ma.period}</span>
                        <span className="font-medium">{val?.toFixed(2) ?? '-'}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <p className="text-xs text-gray-500">
          TradingView Lightweight Charts™ · Copyright (с) 2025 TradingView, Inc.{' '}
          <a className="underline" href="https://www.tradingview.com/">TradingView</a>
        </p>
      </div>
    </div>
  );
};

export default Index;
