// Core Types for TalentFlow Application

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: DepartmentType;
  level: EmployeeLevel;
  avatar?: string;
  skills: string[];
  performance: PerformanceRating;
  tenure: number; // years
  riskLevel: RiskLevel;
  salary: number;
  joinDate: string;
  lastPromotion?: string;
}

export type DepartmentType = 
  | 'Engineering'
  | 'Sales & Marketing'
  | 'Operations'
  | 'Product'
  | 'Customer Success'
  | 'Finance'
  | 'HR'
  | 'Design';

export type EmployeeLevel = 
  | 'Executive'
  | 'Senior'
  | 'Mid-level'
  | 'Junior'
  | 'Intern';

export type PerformanceRating = 
  | 'Excellent'
  | 'Good'
  | 'Satisfactory'
  | 'Needs Improvement';

export type RiskLevel = 
  | 'Low'
  | 'Medium'
  | 'High';

export interface DepartmentStats {
  name: DepartmentType;
  count: number;
  growth: number; // percentage
  openPositions: number;
}

export interface WorkforceMetrics {
  totalEmployees: number;
  openPositions: number;
  forecastAccuracy: number; // percentage
  atRisk: number;
  monthlyGrowth: number;
}

export interface ForecastData {
  month: string;
  actual: number;
  predicted: number;
  confidence: number; // percentage
}

export interface SkillGap {
  skill: string;
  current: number;
  required: number;
  gap: number;
  priority: 'High' | 'Medium' | 'Low';
}

export interface Activity {
  id: string;
  type: 'hire' | 'forecast' | 'alert' | 'approval';
  title: string;
  description: string;
  timestamp: string;
  user?: string;
}

export interface ScenarioConfig {
  id: string;
  name: string;
  description: string;
  revenueGrowth: number; // percentage
  headcountGrowth: number; // percentage
  attritionRate: number; // percentage
  budgetConstraint: number;
}

export interface ScenarioResult {
  scenarioId: string;
  projectedHeadcount: number;
  requiredHiring: number;
  estimatedCost: number;
  riskScore: number;
  recommendations: string[];
}
