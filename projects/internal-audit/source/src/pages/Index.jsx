import { WorkflowTimeline } from '@/components/workflow/WorkflowTimeline';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Briefcase } from 'lucide-react';

const Index = () => (
  <div className="min-h-screen bg-gray-50">
    <div className="bg-white border-b px-6 py-5">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-700 text-white p-2 rounded-lg">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">2024年度内部审计项目</h1>
            <p className="text-xs text-gray-500 mt-1">采购与付款循环 · 模拟审计演示</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Clock className="w-4 h-4" />
          <span>项目周期：2024.10 - 2024.12</span>
        </div>
      </div>
    </div>

    <div className="max-w-[1400px] mx-auto p-6">
      <WorkflowTimeline />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">项目概览</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-xs"><span className="text-gray-500">审计对象</span><span className="font-medium">供应链管理中心</span></div>
            <div className="flex justify-between text-xs"><span className="text-gray-500">覆盖期间</span><span className="font-medium">2023.10 - 2024.09</span></div>
            <div className="flex justify-between text-xs"><span className="text-gray-500">当前阶段</span><span className="font-medium text-blue-600">风险扫描</span></div>
            <div className="flex justify-between text-xs"><span className="text-gray-500">项目状态</span><span className="font-medium text-green-600">进行中</span></div>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">V5 流程说明</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-gray-600 leading-relaxed">
              选择「风险扫描」查看采购流程的控制缺陷，或进入「现场执行」，从预设异常交易中选择抽样复核对象。「报告编制」展示审计报告的章节结构。
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
);

export default Index;
