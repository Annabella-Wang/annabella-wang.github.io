export const defaultSources = [
  { id: 1, name: '采购业务制度V3.2', type: '制度', status: 'ready' },
  { id: 2, name: '2024年Q1-Q3采购台账', type: '台账', status: 'ready' },
  { id: 3, name: '供应链部门SOP文档', type: '文档', status: 'ready' },
  { id: 4, name: '2023年内审发现汇总', type: '审计', status: 'ready' },
  { id: 5, name: '制造业行业风险库2024', type: '风险库', status: 'ready' },
];

export const mockProcessNodes = [
  { id: 'A', name: '需求申请', risk: 'low', hasControl: true, x: 30, y: 30 },
  { id: 'B', name: '预算审核', risk: 'low', hasControl: true, x: 180, y: 30 },
  { id: 'C', name: '供应商筛选', risk: 'high', hasControl: false, x: 330, y: 30 },
  { id: 'D', name: '询价比价', risk: 'medium', hasControl: true, x: 480, y: 30 },
  { id: 'E', name: '合同签订', risk: 'medium', hasControl: true, x: 630, y: 30 },
  { id: 'F', name: '订单下达', risk: 'low', hasControl: true, x: 180, y: 150 },
  { id: 'G', name: '验收入库', risk: 'high', hasControl: false, x: 330, y: 150 },
  { id: 'H', name: '财务对账', risk: 'medium', hasControl: true, x: 480, y: 150 },
  { id: 'I', name: '付款审批', risk: 'high', hasControl: false, x: 630, y: 150 },
];

export const mockRisks = [
  { id: 1, category: '供应商管理', description: '供应商准入缺乏尽职调查，存在关联关系未识别风险', level: 'high', basis: '制度第12条缺失/台账显示单一供应商占比超60%', direction: '重点核查供应商背景与关联关系' },
  { id: 2, category: '采购定价', description: '询价比价流于形式，部分订单未执行比价程序', level: 'medium', basis: '台账中128笔订单缺少比价记录', direction: '抽样核查定价依据与审批记录' },
  { id: 3, category: '验收管理', description: '验收环节缺少第三方抽检，质量争议处理无标准', level: 'high', basis: 'SOP未明确验收标准/审计发现重复出现', direction: '现场观察验收流程，访谈质量部' },
  { id: 4, category: '付款安全', description: '付款审批权限设置不当，大额付款缺少二次复核', level: 'high', basis: '制度中付款权限表与实际操作不符', direction: '穿行测试付款审批流程' },
  { id: 5, category: '海外业务', description: '跨境采购汇率风险未对冲，信用证条款审核不严', level: 'medium', basis: '海外台账显示3笔滞港费损失', direction: '核查信用证开立与外汇对冲记录' },
];

export const mockBenchmarks = [
  { id: 1, company: '某上市电子制造企业', type: '供应商围标舞弊', loss: '约2,300万元', insight: '应建立供应商黑名单共享机制与电子招标平台' },
  { id: 2, company: '某汽车零部件集团', type: '采购人员收受回扣', loss: '约860万元', insight: '关键岗位轮岗与采购数据分析预警相结合' },
  { id: 3, company: '某化工行业龙头', type: '虚假验收套取资金', loss: '约1,500万元', insight: '引入独立第三方抽检与无人机盘库技术' },
];

export const mockAuditPlan = {
  objective: '评估采购与付款循环内部控制有效性，识别重大错报与舞弊风险',
  scope: '2023年10月至2024年9月期间境内5家主体及海外2家主体的采购业务',
  focus: ['供应商准入与关联关系', '采购定价公允性', '验收与入库真实性', '付款审批合规性', '海外业务汇率与信用风险'],
  procedures: ['穿行测试', '控制有效性抽样', '数据分析与异常筛查', '关键人员访谈', '第三方函证与实地盘点'],
  schedule: '预计现场审计4周，数据分析1周，报告编制1周',
};
