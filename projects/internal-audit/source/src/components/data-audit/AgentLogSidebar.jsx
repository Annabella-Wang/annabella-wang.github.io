import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Terminal } from 'lucide-react';

export const AgentLogSidebar = ({ logs, abnormals, isScanning }) => (
  <div className="space-y-4">
    <Card className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-0">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <Bot className="w-5 h-5" />
          <span className="font-semibold text-sm">Agent 智能助手</span>
        </div>
        <p className="text-xs text-indigo-100 leading-relaxed">
          {isScanning
            ? '正在执行多维度数据分析，请稍候...'
            : abnormals.length > 0
            ? `分析完成。发现 ${abnormals.length} 项异常，其中 ${abnormals.filter(a => a.level === 'high').length} 项高风险。已自动标记 ${abnormals.filter(a => a.isSampled).length} 个抽样样本。注意：仅做异常提示，请内审人员人工核实取证。`
            : '我已准备就绪，可对接财务、采购、销售及海外数据，自动执行重复交易、异常付款、关联交易、超预算、异常时差等分析程序。'}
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
        {isScanning && <div className="text-xs text-indigo-600 animate-pulse">Agent 正在分析...</div>}
      </CardContent>
    </Card>
  </div>
);
