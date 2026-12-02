import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, DollarSign, Lightbulb } from 'lucide-react';

export const BenchmarkTab = ({ benchmarks, isScanning }) => {
  if (!benchmarks && !isScanning) {
    return <div className="flex items-center justify-center h-full text-sm text-gray-400">启动扫描后生成行业对标</div>;
  }

  return (
    <div className="space-y-3 overflow-auto h-full pr-1">
      {benchmarks?.map((b) => (
        <Card key={b.id} className="border-l-4 border-l-orange-400">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-gray-800">{b.company}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-0">
            <div className="flex items-center gap-2 text-xs">
              <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />
              <span className="text-gray-700 font-medium">{b.type}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <DollarSign className="w-3.5 h-3.5 text-red-500" />
              <span className="text-gray-600">损失金额：{b.loss}</span>
            </div>
            <div className="flex items-start gap-2 text-xs bg-gray-50 p-2 rounded">
              <Lightbulb className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
              <span className="text-gray-700">{b.insight}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
