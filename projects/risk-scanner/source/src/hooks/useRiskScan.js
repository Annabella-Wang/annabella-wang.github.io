import { useState, useCallback } from 'react';
import { defaultSources, mockProcessNodes, mockRisks, mockBenchmarks, mockAuditPlan } from '@/data/mockRiskData';

export const useRiskScan = () => {
  const [sources] = useState(defaultSources);
  const [activeTab, setActiveTab] = useState('process');
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([{ time: '系统', msg: '风险扫描Agent已就绪，等待启动...' }]);
  const [results, setResults] = useState(null);

  const addLog = useCallback((msg) => {
    setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), msg }]);
  }, []);

  const startScan = useCallback(() => {
    if (isScanning) return;
    setIsScanning(true);
    setProgress(0);
    setResults(null);
    setLogs([{ time: '系统', msg: '开始风险扫描...' }]);

    const steps = [
      { p: 10, msg: '正在读取业务制度与台账数据...', delay: 600 },
      { p: 25, msg: '分析采购-付款业务流程，识别节点...', delay: 1200 },
      { p: 40, msg: '检测控制点：发现供应商筛选环节缺少分级审批控制', delay: 1800 },
      { p: 55, msg: '对比境内外业务数据，识别异常交易模式...', delay: 2400 },
      { p: 70, msg: '检索行业风险库与同行业内审案例...', delay: 3000 },
      { p: 85, msg: '生成初步风险清单与高风险环节图谱...', delay: 3600 },
      { p: 100, msg: '审计方案建议生成完毕', delay: 4200 },
    ];

    steps.forEach(({ p, msg, delay }) => {
      setTimeout(() => {
        setProgress(p);
        addLog(msg);
        if (p === 100) {
          setResults({ processNodes: mockProcessNodes, risks: mockRisks, benchmarks: mockBenchmarks, auditPlan: mockAuditPlan });
          setIsScanning(false);
        }
      }, delay);
    });
  }, [isScanning, addLog]);

  return { sources, activeTab, setActiveTab, isScanning, progress, logs, results, startScan };
};
