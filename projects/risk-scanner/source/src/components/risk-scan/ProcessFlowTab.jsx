import { FlowNode } from './FlowNode';

const EDGES = [
  ['A','B'], ['B','C'], ['C','D'], ['D','E'],
  ['B','F'], ['F','G'], ['G','H'], ['H','I'],
  ['E','I'],
];

const getCenter = (n) => ({ x: (n?.x || 0) + 55, y: (n?.y || 0) + 18 });

export const ProcessFlowTab = ({ nodes, isScanning }) => {
  if (!nodes && !isScanning) {
    return <div className="flex items-center justify-center h-full text-sm text-gray-400">启动扫描后生成业务流程图</div>;
  }

  return (
    <div className="relative w-full h-full overflow-auto">
      <div className="absolute inset-0" style={{ minWidth: 720, minHeight: 240 }}>
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {EDGES.map(([from, to], i) => {
            const a = nodes?.find(n => n.id === from);
            const b = nodes?.find(n => n.id === to);
            if (!a || !b) return null;
            const ac = getCenter(a);
            const bc = getCenter(b);
            const isHigh = a.risk === 'high' || b.risk === 'high';
            return (
              <line key={i} x1={ac.x} y1={ac.y} x2={bc.x} y2={bc.y}
                stroke={isHigh ? '#ef4444' : '#d1d5db'}
                strokeWidth={isHigh ? 2 : 1}
                strokeDasharray={!a.hasControl || !b.hasControl ? '4 2' : '0'}
              />
            );
          })}
        </svg>
        {nodes?.map(n => <FlowNode key={n.id} node={n} />)}
      </div>
    </div>
  );
};
