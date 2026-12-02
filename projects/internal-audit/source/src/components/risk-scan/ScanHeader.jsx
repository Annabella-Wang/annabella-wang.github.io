import { Shield, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export const ScanHeader = ({ isScanning, progress, startScan }) => (
  <div className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-20">
    <div className="flex items-center gap-3">
      <div className="bg-blue-600 text-white p-2 rounded-lg">
        <Shield className="w-5 h-5" />
      </div>
      <div>
        <h1 className="text-lg font-bold text-gray-900">智能风险扫描 Agent</h1>
        <p className="text-xs text-gray-500">模拟审计演示 · 采购与付款风险识别</p>
      </div>
    </div>
    <div className="flex items-center gap-4 w-96">
      {isScanning && <Progress value={progress} className="flex-1" />}
      <Button size="sm" onClick={startScan} disabled={isScanning} className="gap-1">
        {isScanning ? <RotateCcw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
        {isScanning ? '分析中...' : '启动扫描'}
      </Button>
    </div>
  </div>
);
