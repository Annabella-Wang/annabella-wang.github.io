export const defaultDataSources = [
  { id: 1, name: '财务总账系统', type: '财务', status: 'connected', records: 125000 },
  { id: 2, name: '采购管理系统', type: '采购', status: 'connected', records: 8600 },
  { id: 3, name: '销售订单系统', type: '销售', status: 'connected', records: 15200 },
  { id: 4, name: '海外事业群ERP', type: '海外', status: 'connected', records: 4300 },
  { id: 5, name: '资金付款系统', type: '资金', status: 'connected', records: 9800 },
];

export const mockAbnormals = [
  { id: 101, type: '重复交易', subtype: '相同对手方短时间内多笔', level: 'high', description: '供应商A在3月15日10分钟内收到3笔各50万付款', reason: '付款审批未识别拆分支付，疑似规避大额审批', dataSource: '资金付款系统', amount: 1500000, date: '2024-03-15', isSampled: true, overseas: false, department: '采购部' },
  { id: 102, type: '异常付款', subtype: '节假日大额付款', level: 'high', description: '2月10日（周六，春节假期）向境外账户付款200万', reason: '节假日大额付款缺乏额外授权，存在资金风险', dataSource: '资金付款系统', amount: 2000000, date: '2024-02-10', isSampled: true, overseas: true, department: '海外事业部' },
  { id: 103, type: '关联交易', subtype: '价格显著偏离市场', level: 'medium', description: '向关联方B公司采购原材料单价高于市场价35%', reason: '关联交易定价缺乏第三方比价依据', dataSource: '采购管理系统', amount: 800000, date: '2024-04-02', isSampled: false, overseas: false, department: '供应链部' },
  { id: 104, type: '超预算', subtype: '部门月度超支', level: 'medium', description: '市场部Q2推广费用超出预算120%', reason: '预算控制失效，费用审批未关联预算余额校验', dataSource: '财务总账系统', amount: 450000, date: '2024-06-30', isSampled: true, overseas: false, department: '市场部' },
  { id: 105, type: '异常时差交易', subtype: '海外子公司深夜大额交易', level: 'high', description: '新加坡子公司凌晨3:15发生单笔80万美金付款', reason: '异常时段交易可能涉及非授权操作或系统漏洞', dataSource: '海外事业群ERP', amount: 5600000, date: '2024-05-18', isSampled: true, overseas: true, department: '海外财务部' },
  { id: 106, type: '重复交易', subtype: '相同金额重复报销', level: 'low', description: '员工张某5月报销两笔完全相同的差旅费各3200元', reason: '报销审核未识别重复单据', dataSource: '财务总账系统', amount: 3200, date: '2024-05-22', isSampled: false, overseas: false, department: '行政部' },
  { id: 107, type: '异常付款', subtype: '对手方账户变更', level: 'medium', description: '长期合作供应商C的收款账户突然变更为个人账户', reason: '账户变更缺乏严格的验证流程，存在诈骗风险', dataSource: '资金付款系统', amount: 350000, date: '2024-07-01', isSampled: true, overseas: false, department: '采购部' },
  { id: 108, type: '关联交易', subtype: '未识别关联方', level: 'high', description: '新供应商D的实控人与公司某高管存在亲属关系', reason: '供应商背景调查缺失，关联方识别机制不完善', dataSource: '采购管理系统', amount: 1200000, date: '2024-01-15', isSampled: true, overseas: false, department: '采购部' },
];

export const mockOverseasDocs = [
  { id: 201, docType: 'Invoice', originalLang: 'English', title: 'Commercial Invoice #INV-2024-0892', content: 'Shipped 500 units of electronic components from Singapore to Shenzhen. Unit price: USD 120. Total: USD 60,000. Payment term: T/T 60 days.', translated: '从新加坡向深圳发运500件电子元器件。单价：120美元。总额：6万美元。付款条件：电汇60天。', reconciliation: '与采购订单PO-2024-1567数量一致，单价偏离系统标准价8%，建议核实' },
  { id: 202, docType: 'Contract', originalLang: 'Japanese', title: '購買契約書 #JP-2024-033', content: '甲方向乙方采购精密模具一套，采购金额JPY 12,500,000。交货期：2024年8月30日。', translated: '甲方向乙方采购精密模具一套，采购金额1,250万日元。交货期：2024年8月30日。', reconciliation: '与ERP订单金额一致，但交货期已逾期15天，未在系统内标记预警' },
];
