import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { RiskBadge } from './RiskBadge';

export const RiskListTab = ({ risks, isScanning }) => {
  if (!risks && !isScanning) {
    return <div className="flex items-center justify-center h-full text-sm text-gray-400">启动扫描后生成风险清单</div>;
  }

  return (
    <div className="overflow-auto h-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-xs">序号</TableHead>
            <TableHead className="text-xs">风险领域</TableHead>
            <TableHead className="text-xs w-1/3">风险描述</TableHead>
            <TableHead className="text-xs">等级</TableHead>
            <TableHead className="text-xs w-1/4">审计方向</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {risks?.map((r, i) => (
            <TableRow key={r.id}>
              <TableCell className="text-xs">{i + 1}</TableCell>
              <TableCell className="text-xs font-medium">{r.category}</TableCell>
              <TableCell className="text-xs text-gray-600">{r.description}</TableCell>
              <TableCell><RiskBadge level={r.level} /></TableCell>
              <TableCell className="text-xs text-gray-600">{r.direction}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
