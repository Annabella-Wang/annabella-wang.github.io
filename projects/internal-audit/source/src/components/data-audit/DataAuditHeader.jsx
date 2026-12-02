import { BarChart3, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export const DataAuditHeader = ({ isScanning, progress, startScan }) => (
  <div className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-20">
    <div className="flex items-center gap-3">
      <div className="bg-indigo-600 text-white p-2 rounded-lg">
        <BarChart3 className="w-5 h-5" />
      </div>
      <div>
        <h1 className="text-lg font-bold text-gray-900">数据分析 & 异常排查 Agent</h1>
        <p className="text-xs text-gray-500">模拟数据 · 现场执行 · 仅做异常提示，不做审计结论</p>
      </div>
    </div>
    <div className="flex items-center gap-4 w-96">
      {isScanning && <Progress value={progress} className="flex-1" />}
      <Button size="sm" onClick={startScan} disabled={isScanning} className="gap-1">
        {isScanning ? <RotateCcw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
        {isScanning ? '分析中...' : '启动分析'}
      </Button>
    </div>
  </div>
);
