import { HomeIcon, Shield, BarChart3, FileText } from "lucide-react";
import Index from "./pages/Index.jsx";
import RiskScanAgent from "./pages/RiskScanAgent.jsx";
import DataAuditAgent from "./pages/DataAuditAgent.jsx";
import ReportAgent from "./pages/ReportAgent.jsx";

export const navItems = [
  { title: "工作台", to: "/", icon: <HomeIcon className="h-4 w-4" />, page: <Index /> },
  { title: "风险扫描", to: "/risk-scan", icon: <Shield className="h-4 w-4" />, page: <RiskScanAgent /> },
  { title: "数据审计", to: "/data-audit", icon: <BarChart3 className="h-4 w-4" />, page: <DataAuditAgent /> },
  { title: "报告编制", to: "/report", icon: <FileText className="h-4 w-4" />, page: <ReportAgent /> },
];
