import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { RiskBadge } from '../risk-scan/RiskBadge';

export const SamplingListTab = ({ abnormals, isScanning }) => {
  const sampled = abnormals.filter(a => a.isSampled);

  if (!sampled.length && !isScanning) {
    return <div className="flex items-center justify-center h-full text-sm text-gray-400">在异常清单中标记样本后，此处自动生成抽样清单</div>;
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium text-gray-700">已标记样本：<span className="text-indigo-600 font-bold">{sampled.length}</span> 个</p>
        <Button size="sm" variant="outline" className="gap-1 text-xs">
          <Download className="w-3.5 h-3.5" />导出抽样清单
        </Button>
      </div>
      <div className="overflow-auto flex-1">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs">序号</TableHead>
              <TableHead className="text-xs">异常类型</TableHead>
              <TableHead className="text-xs w-1/3">描述</TableHead>
              <TableHead className="text-xs">等级</TableHead>
              <TableHead className="text-xs">金额</TableHead>
              <TableHead className="text-xs w-1/3">为什么值得查</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sampled.map((a, i) => (
              <TableRow key={a.id}>
                <TableCell className="text-xs">{i + 1}</TableCell>
                <TableCell className="text-xs"><Badge variant="outline" className="text-[10px]">{a.type}</Badge></TableCell>
                <TableCell className="text-xs text-gray-700">{a.description}</TableCell>
                <TableCell><RiskBadge level={a.level} /></TableCell>
                <TableCell className="text-xs font-mono">¥{a.amount.toLocaleString()}</TableCell>
                <TableCell className="text-xs text-indigo-700 bg-indigo-50 rounded px-2 py-1">{a.reason}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
