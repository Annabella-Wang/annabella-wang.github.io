import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Terminal } from 'lucide-react';

export const AgentSidebar = ({ logs, results, isScanning }) => (
  <div className="space-y-4">
    <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-0">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <Bot className="w-5 h-5" />
          <span className="font-semibold text-sm">Agent 智能助手</span>
        </div>
        <p className="text-xs text-blue-100 leading-relaxed">
          {isScanning
            ? '正在分析资料中，请稍候...'
            : results
            ? '分析完成。已识别 3 个高风险环节，建议优先关注供应商管理与付款审批。'
            : '我已准备就绪，可自动研读业务流程、识别控制缺陷并生成审计方案。'}
        </p>
      </CardContent>
    </Card>

    <Card className="h-[420px] flex flex-col">
      <CardHeader className="pb-2 flex flex-row items-center gap-2">
        <Terminal className="w-4 h-4 text-gray-500" />
        <CardTitle className="text-sm font-semibold text-gray-700">执行日志</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto space-y-2 pt-0">
        {logs.map((log, i) => (
          <div key={i} className="text-xs">
            <span className="text-gray-400 font-mono">{log.time}</span>
            <p className="text-gray-700 mt-0.5">{log.msg}</p>
          </div>
        ))}
        {isScanning && <div className="text-xs text-blue-600 animate-pulse">Agent 正在分析...</div>}
      </CardContent>
    </Card>
  </div>
);
