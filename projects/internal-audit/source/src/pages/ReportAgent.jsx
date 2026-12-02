import { useState } from 'react';
import { FileText, Bot, Terminal, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MiniWorkflowBar } from '@/components/workflow/MiniWorkflowBar';
import { useNavigate } from 'react-router-dom';

const ReportAgent = () => {
  const navigate = useNavigate();
  const [logs] = useState([{ time: '系统', msg: '审计报告Agent已就绪，等待前置阶段数据汇入...' }]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="bg-teal-600 text-white p-2 rounded-lg"><FileText className="w-5 h-5" /></div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">审计报告 Agent</h1>
            <p className="text-xs text-gray-500">自动汇总审计发现，辅助生成报告初稿</p>
          </div>
        </div>
        <Button size="sm" variant="outline" className="gap-1" onClick={() => navigate('/')}>
          <ArrowLeft className="w-4 h-4" />返回工作台
        </Button>
      </div>
      <MiniWorkflowBar />
      <div className="max-w-[1200px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardContent className="p-5">
              <h3 className="text-sm font-bold mb-4">报告结构预览</h3>
              <div className="space-y-2">
                {['一、审计概况与目标', '二、主要审计发现', '三、风险评估结果', '四、管理建议与整改要求', '五、附件清单'].map((s, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded border text-xs text-gray-700">
                    <span>{s}</span>
                    <span className="text-gray-400">等待数据汇入</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-teal-600 to-emerald-700 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2"><Bot className="w-5 h-5" /><span className="font-semibold text-sm">Agent 智能助手</span></div>
              <p className="text-xs text-teal-100 leading-relaxed">
                报告Agent将自动整合风险扫描与现场执行阶段的输出，生成结构化审计报告，支持一键导出 Word / PDF。
              </p>
            </CardContent>
          </Card>
          <Card className="h-[300px] flex flex-col">
            <CardContent className="flex-1 overflow-auto space-y-2 pt-4">
              <div className="flex items-center gap-2 mb-2"><Terminal className="w-4 h-4 text-gray-500" /><span className="text-sm font-semibold text-gray-700">执行日志</span></div>
              {logs.map((log, i) => (
                <div key={i} className="text-xs">
                  <span className="text-gray-400 font-mono">{log.time}</span>
                  <p className="text-gray-700 mt-0.5">{log.msg}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ReportAgent;
