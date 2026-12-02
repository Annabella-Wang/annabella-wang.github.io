import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const PlanSection = ({ icon: Icon, title, content, list }) => (
  <Card>
    <CardHeader className="pb-2 flex flex-row items-center gap-2">
      <Icon className="w-4 h-4 text-blue-600" />
      <CardTitle className="text-sm font-semibold text-gray-800">{title}</CardTitle>
    </CardHeader>
    <CardContent className="pt-0">
      {content && <p className="text-xs text-gray-600 leading-relaxed">{content}</p>}
      {list && (
        <ul className="space-y-1.5">
          {list.map((item, i) => (
            <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-blue-400 mt-1.5 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </CardContent>
  </Card>
);
