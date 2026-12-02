import { useState, useCallback } from 'react';
import { defaultDataSources, mockAbnormals, mockOverseasDocs } from '@/data/mockDataAuditData';

export const useDataAudit = () => {
  const [sources] = useState(defaultDataSources);
  const [activeTab, setActiveTab] = useState('overview');
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([{ time: '系统', msg: '数据分析Agent已就绪，等待启动...' }]);
  const [abnormals, setAbnormals] = useState([]);
  const [overseasDocs] = useState(mockOverseasDocs);

  const addLog = useCallback((msg) => {
    setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), msg }]);
  }, []);

  const toggleSample = useCallback((id) => {
    setAbnormals(prev => prev.map(a => a.id === id ? { ...a, isSampled: !a.isSampled } : a));
  }, []);

  const startScan = useCallback(() => {
    if (isScanning) return;
    setIsScanning(true);
    setProgress(0);
    setAbnormals([]);
    setLogs([{ time: '系统', msg: '开始执行数据分析程序...' }]);

    const steps = [
      { p: 15, msg: '正在连接财务总账与采购系统...', delay: 500 },
      { p: 30, msg: '执行重复交易扫描：发现3组疑似重复付款', delay: 1200 },
      { p: 45, msg: '执行异常付款检测：标记2笔节假日大额付款', delay: 2000 },
      { p: 60, msg: '执行关联交易筛查：识别1笔价格偏离与1笔未识别关联方', delay: 2800 },
      { p: 75, msg: '执行预算执行分析：市场部Q2超预算120%', delay: 3600 },
      { p: 85, msg: '执行海外时差异常分析：新加坡子公司凌晨大额交易', delay: 4200 },
      { p: 95, msg: '多语言单据翻译与勾稽核对完成', delay: 5000 },
      { p: 100, msg: '异常排查完成，生成抽样清单', delay: 5800 },
    ];

    steps.forEach(({ p, msg, delay }) => {
      setTimeout(() => {
        setProgress(p);
        addLog(msg);
        if (p === 100) {
          setAbnormals(mockAbnormals);
          setIsScanning(false);
        }
      }, delay);
    });
  }, [isScanning, addLog]);

  const stats = {
    total: abnormals.length,
    high: abnormals.filter(a => a.level === 'high').length,
    medium: abnormals.filter(a => a.level === 'medium').length,
    low: abnormals.filter(a => a.level === 'low').length,
    sampled: abnormals.filter(a => a.isSampled).length,
  };

  return { sources, activeTab, setActiveTab, isScanning, progress, logs, abnormals, overseasDocs, stats, startScan, toggleSample };
};
