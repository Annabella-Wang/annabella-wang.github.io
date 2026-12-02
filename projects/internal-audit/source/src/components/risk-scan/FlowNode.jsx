const riskStyles = {
  low: 'bg-green-50 border-green-200 text-green-800',
  medium: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  high: 'bg-red-50 border-red-300 text-red-800',
};

export const FlowNode = ({ node }) => (
  <div
    className={`absolute px-3 py-2 rounded-md border text-xs font-medium shadow-sm ${riskStyles[node.risk] || 'bg-gray-50 border-gray-200'}`}
    style={{ left: node.x, top: node.y, width: 110 }}
  >
    <div className="flex items-center gap-1.5">
      {!node.hasControl && <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" title="控制点缺失" />}
      <span className="truncate">{node.name}</span>
    </div>
  </div>
);
