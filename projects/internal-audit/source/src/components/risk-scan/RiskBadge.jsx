const levelMap = {
  high: { label: '高', className: 'bg-red-100 text-red-700' },
  medium: { label: '中', className: 'bg-yellow-100 text-yellow-700' },
  low: { label: '低', className: 'bg-green-100 text-green-700' },
};

export const RiskBadge = ({ level }) => {
  const cfg = levelMap[level] || levelMap.low;
  return <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${cfg.className}`}>{cfg.label}</span>;
};
