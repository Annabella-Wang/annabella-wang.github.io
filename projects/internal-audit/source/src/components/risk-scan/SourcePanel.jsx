import { FileText, Database, ClipboardList, AlertTriangle, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const iconMap = {
  制度: BookOpen,
  台账: Database,
  文档: FileText,
  审计: ClipboardList,
  风险库: AlertTriangle,
};

export const SourcePanel = ({ sources, isScanning }) => (
  <Card className="h-full">
    <CardHeader className="pb-3">
      <CardTitle className="text-sm font-semibold text-gray-700">输入资料源</CardTitle>
    </CardHeader>
    <CardContent className="space-y-3">
      {sources.map((s) => {
        const Icon = iconMap[s.type] || FileText;
        return (
          <div key={s.id} className={`flex items-center gap-3 p-3 rounded-lg border ${isScanning ? 'animate-pulse bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-100'}`}>
            <Icon className="w-4 h-4 text-gray-500" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">{s.name}</p>
              <p className="text-xs text-gray-400">{s.type}</p>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-100 text-green-700">已就绪</span>
          </div>
        );
      })}
    </CardContent>
  </Card>
);
