import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { RiskBadge } from '../risk-scan/RiskBadge';

export const AbnormalListTab = ({ abnormals, isScanning, toggleSample }) => {
  if (!abnormals.length && !isScanning) {
    return <div className="flex items-center justify-center h-full text-sm text-gray-400">启动分析后生成异常清单</div>;
  }

  return (
    <div className="overflow-auto h-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-xs w-10">抽样</TableHead>
            <TableHead className="text-xs">异常类型</TableHead>
            <TableHead className="text-xs w-1/4">描述</TableHead>
            <TableHead className="text-xs">等级</TableHead>
            <TableHead className="text-xs">数据来源</TableHead>
            <TableHead className="text-xs">金额</TableHead>
            <TableHead className="text-xs w-1/4">异常原因</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {abnormals.map((a) => (
            <TableRow key={a.id}>
              <TableCell><Checkbox checked={a.isSampled} onCheckedChange={() => toggleSample(a.id)} /></TableCell>
              <TableCell className="text-xs">
                <Badge variant="outline" className="text-[10px]">{a.type}</Badge>
                <div className="text-[10px] text-gray-500 mt-0.5">{a.subtype}</div>
              </TableCell>
              <TableCell className="text-xs text-gray-700">{a.description}</TableCell>
              <TableCell><RiskBadge level={a.level} /></TableCell>
              <TableCell className="text-xs text-gray-600">{a.dataSource}</TableCell>
              <TableCell className="text-xs font-mono">¥{a.amount.toLocaleString()}</TableCell>
              <TableCell className="text-xs text-gray-600">{a.reason}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
