import { Employee, DepartmentStats, WorkforceMetrics, ForecastData, SkillGap, Activity } from '../types';

// Mock Employees Data
export const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'John Davis',
    email: 'john.davis@talentflow.com',
    role: 'Senior Software Engineer',
    department: 'Engineering',
    level: 'Senior',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
    performance: 'Excellent',
    tenure: 4.2,
    riskLevel: 'Low',
    salary: 125000,
    joinDate: '2020-03-15',
    lastPromotion: '2023-01-10',
  },
  {
    id: '2',
    name: 'Sarah Miller',
    email: 'sarah.miller@talentflow.com',
    role: 'Product Manager',
    department: 'Product',
    level: 'Senior',
    skills: ['Product Strategy', 'Agile', 'Data Analysis', 'Roadmapping'],
    performance: 'Excellent',
    tenure: 2.8,
    riskLevel: 'Low',
    salary: 135000,
    joinDate: '2021-06-01',
    lastPromotion: '2023-06-01',
  },
  {
    id: '3',
    name: 'Michael Johnson',
    email: 'michael.johnson@talentflow.com',
    role: 'Sales Director',
    department: 'Sales & Marketing',
    level: 'Executive',
    skills: ['Enterprise Sales', 'Leadership', 'Negotiation', 'Strategy'],
    performance: 'Excellent',
    tenure: 5.1,
    riskLevel: 'Medium',
    salary: 165000,
    joinDate: '2019-02-20',
    lastPromotion: '2022-07-01',
  },
  {
    id: '4',
    name: 'Emily Wong',
    email: 'emily.wong@talentflow.com',
    role: 'UX Designer',
    department: 'Design',
    level: 'Mid-level',
    skills: ['UI/UX Design', 'Figma', 'User Research', 'Prototyping'],
    performance: 'Good',
    tenure: 1.5,
    riskLevel: 'Low',
    salary: 95000,
    joinDate: '2022-09-10',
  },
  {
    id: '5',
    name: 'Robert Patel',
    email: 'robert.patel@talentflow.com',
    role: 'DevOps Engineer',
    department: 'Engineering',
    level: 'Senior',
    skills: ['Kubernetes', 'Docker', 'CI/CD', 'AWS', 'Terraform'],
    performance: 'Excellent',
    tenure: 3.7,
    riskLevel: 'Low',
    salary: 130000,
    joinDate: '2020-08-05',
    lastPromotion: '2023-03-15',
  },
  {
    id: '6',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@talentflow.com',
    role: 'Marketing Manager',
    department: 'Sales & Marketing',
    level: 'Mid-level',
    skills: ['Digital Marketing', 'Content Strategy', 'SEO', 'Analytics'],
    performance: 'Good',
    tenure: 2.3,
    riskLevel: 'Low',
    salary: 98000,
    joinDate: '2021-12-01',
  },
  {
    id: '7',
    name: 'David Chen',
    email: 'david.chen@talentflow.com',
    role: 'Backend Engineer',
    department: 'Engineering',
    level: 'Mid-level',
    skills: ['Python', 'Django', 'PostgreSQL', 'Redis'],
    performance: 'Good',
    tenure: 2.1,
    riskLevel: 'Medium',
    salary: 105000,
    joinDate: '2022-02-15',
  },
  {
    id: '8',
    name: 'Jennifer Taylor',
    email: 'jennifer.taylor@talentflow.com',
    role: 'Customer Success Manager',
    department: 'Customer Success',
    level: 'Senior',
    skills: ['Customer Relations', 'Account Management', 'Training', 'CRM'],
    performance: 'Excellent',
    tenure: 3.5,
    riskLevel: 'Low',
    salary: 110000,
    joinDate: '2020-10-01',
    lastPromotion: '2023-04-01',
  },
  {
    id: '9',
    name: 'Alex Rodriguez',
    email: 'alex.rodriguez@talentflow.com',
    role: 'Frontend Engineer',
    department: 'Engineering',
    level: 'Junior',
    skills: ['React', 'JavaScript', 'CSS', 'HTML'],
    performance: 'Good',
    tenure: 0.8,
    riskLevel: 'Low',
    salary: 85000,
    joinDate: '2023-06-15',
  },
  {
    id: '10',
    name: 'Maria Garcia',
    email: 'maria.garcia@talentflow.com',
    role: 'HR Manager',
    department: 'HR',
    level: 'Senior',
    skills: ['Recruitment', 'Employee Relations', 'Compliance', 'HRIS'],
    performance: 'Excellent',
    tenure: 4.5,
    riskLevel: 'Low',
    salary: 115000,
    joinDate: '2019-09-01',
    lastPromotion: '2022-09-01',
  },
];

// Department Statistics
export const mockDepartmentStats: DepartmentStats[] = [
  { name: 'Engineering', count: 87, growth: 15, openPositions: 8 },
  { name: 'Sales & Marketing', count: 62, growth: 8, openPositions: 5 },
  { name: 'Operations', count: 45, growth: 5, openPositions: 2 },
  { name: 'Product', count: 32, growth: 12, openPositions: 3 },
  { name: 'Customer Success', count: 21, growth: 10, openPositions: 0 },
];

// Workforce Metrics
export const mockWorkforceMetrics: WorkforceMetrics = {
  totalEmployees: 247,
  openPositions: 18,
  forecastAccuracy: 94,
  atRisk: 7,
  monthlyGrowth: 4.8,
};

// Forecast Data (6 months)
export const mockForecastData: ForecastData[] = [
  { month: 'Jan', actual: 235, predicted: 237, confidence: 92 },
  { month: 'Feb', actual: 240, predicted: 242, confidence: 93 },
  { month: 'Mar', actual: 245, predicted: 247, confidence: 94 },
  { month: 'Apr', actual: 247, predicted: 248, confidence: 94 },
  { month: 'May', actual: 0, predicted: 253, confidence: 93 },
  { month: 'Jun', actual: 0, predicted: 258, confidence: 92 },
];

// Skill Gaps
export const mockSkillGaps: SkillGap[] = [
  { skill: 'DevOps', current: 5, required: 8, gap: 3, priority: 'High' },
  { skill: 'Data Science', current: 2, required: 5, gap: 3, priority: 'High' },
  { skill: 'Product Management', current: 6, required: 8, gap: 2, priority: 'Medium' },
  { skill: 'UI/UX Design', current: 8, required: 10, gap: 2, priority: 'Medium' },
  { skill: 'Sales Engineering', current: 3, required: 5, gap: 2, priority: 'Medium' },
  { skill: 'Mobile Development', current: 4, required: 6, gap: 2, priority: 'Low' },
];

// Recent Activities
export const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'hire',
    title: 'New Hire Approved',
    description: 'Senior Software Engineer position approved for Engineering team',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    type: 'forecast',
    title: 'Forecast Generated',
    description: 'Q2 2026 workforce forecast completed with 94% confidence',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    type: 'alert',
    title: 'Skill Gap Identified',
    description: 'Critical shortage in DevOps skills - 3 positions needed',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    type: 'approval',
    title: 'Strategic Plan Approved',
    description: '2026 Workforce Strategic Plan approved by executive team',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Helper function to get employees by department
export const getEmployeesByDepartment = (department: string): Employee[] => {
  return mockEmployees.filter(emp => emp.department === department);
};

// Helper function to get high-risk employees
export const getHighRiskEmployees = (): Employee[] => {
  return mockEmployees.filter(emp => emp.riskLevel === 'High' || emp.riskLevel === 'Medium');
};

// Helper function to calculate average tenure by department
export const getAverageTenureByDepartment = (department: string): number => {
  const employees = getEmployeesByDepartment(department);
  if (employees.length === 0) return 0;
  const totalTenure = employees.reduce((sum, emp) => sum + emp.tenure, 0);
  return Math.round((totalTenure / employees.length) * 10) / 10;
};
