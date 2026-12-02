import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Languages, CheckCircle2 } from 'lucide-react';

export const OverseasDocTab = ({ docs, isScanning }) => {
  if (!docs.length && !isScanning) {
    return <div className="flex items-center justify-center h-full text-sm text-gray-400">启动分析后处理海外单据</div>;
  }

  return (
    <div className="space-y-4 overflow-auto h-full pr-1">
      {docs.map((d) => (
        <Card key={d.id} className="border-l-4 border-l-purple-400">
          <CardHeader className="pb-2 flex flex-row items-center gap-2">
            <Globe className="w-4 h-4 text-purple-500" />
            <CardTitle className="text-sm font-semibold text-gray-800">{d.title}</CardTitle>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 ml-auto">{d.originalLang}</span>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded border">{d.content}</div>
            <div className="flex items-start gap-2 text-xs">
              <Languages className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
              <div className="text-gray-700">{d.translated}</div>
            </div>
            <div className="flex items-start gap-2 text-xs bg-amber-50 p-2 rounded border border-amber-100">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
              <span className="text-amber-800 font-medium">勾稽核对：{d.reconciliation}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
