import { Users, Briefcase, TrendingUp, AlertTriangle, Target, FileText, BarChart3, Sparkles, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { 
  mockWorkforceMetrics, 
  mockDepartmentStats, 
  mockActivities 
} from '../data/mockData';
import { 
  Line, 
  AreaChart,
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Chart data with gradients
const growthData = [
  { month: 'Jan', employees: 235, target: 230 },
  { month: 'Feb', employees: 240, target: 238 },
  { month: 'Mar', employees: 245, target: 244 },
  { month: 'Apr', employees: 247, target: 250 },
  { month: 'May', employees: 253, target: 256 },
  { month: 'Jun', employees: 258, target: 262 },
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444'];

const Dashboard = () => {
  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now.getTime() - time.getTime()) / 1000);

    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
    return `${Math.floor(diff / 86400)} days ago`;
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'hire':
        return '✓';
      case 'forecast':
        return '📊';
      case 'alert':
        return '⚠️';
      case 'approval':
        return '✓';
      default:
        return '📋';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'hire':
        return 'bg-gradient-to-br from-green-400 to-green-600 text-white';
      case 'forecast':
        return 'bg-gradient-to-br from-blue-400 to-blue-600 text-white';
      case 'alert':
        return 'bg-gradient-to-br from-amber-400 to-amber-600 text-white';
      case 'approval':
        return 'bg-gradient-to-br from-green-400 to-green-600 text-white';
      default:
        return 'bg-gradient-to-br from-slate-400 to-slate-600 text-white';
    }
  };

  // Pie chart data for departments
  const deptPieData = mockDepartmentStats.map(dept => ({
    name: dept.name,
    value: dept.count
  }));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header with Gradient */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 p-8 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-4 -ml-4 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-8 w-8" />
            <h1 className="text-4xl font-bold font-display">Dashboard Overview</h1>
          </div>
          <p className="text-blue-100 text-lg">
            Welcome back! Here's what's happening with your workforce today.
          </p>
          
          {/* Quick Stats in Header */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-blue-100 text-sm mb-1">Growth Rate</p>
              <p className="text-2xl font-bold flex items-center gap-2">
                +{mockWorkforceMetrics.monthlyGrowth}%
                <ArrowUpRight className="h-5 w-5 text-green-300" />
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-blue-100 text-sm mb-1">This Month</p>
              <p className="text-2xl font-bold">+12</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-blue-100 text-sm mb-1">Departments</p>
              <p className="text-2xl font-bold">{mockDepartmentStats.length}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-blue-100 text-sm mb-1">Avg Tenure</p>
              <p className="text-2xl font-bold">3.2 yrs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions with Gradient Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Link
          to="/forecasting"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
        >
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white/20 blur-2xl group-hover:bg-white/30 transition-all"></div>
          <div className="relative">
            <TrendingUp className="h-8 w-8 mb-3" />
            <h3 className="text-xl font-bold mb-1">Forecast</h3>
            <p className="text-sm text-blue-100">AI Predictions</p>
          </div>
        </Link>

        <Link
          to="/gap-analysis"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
        >
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white/20 blur-2xl group-hover:bg-white/30 transition-all"></div>
          <div className="relative">
            <Target className="h-8 w-8 mb-3" />
            <h3 className="text-xl font-bold mb-1">Gap Analysis</h3>
            <p className="text-sm text-amber-100">Find Gaps</p>
          </div>
        </Link>

        <Link
          to="/scenarios"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
        >
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white/20 blur-2xl group-hover:bg-white/30 transition-all"></div>
          <div className="relative">
            <BarChart3 className="h-8 w-8 mb-3" />
            <h3 className="text-xl font-bold mb-1">Scenarios</h3>
            <p className="text-sm text-purple-100">Model Future</p>
          </div>
        </Link>

        <Link
          to="/reports"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
        >
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white/20 blur-2xl group-hover:bg-white/30 transition-all"></div>
          <div className="relative">
            <FileText className="h-8 w-8 mb-3" />
            <h3 className="text-xl font-bold mb-1">Reports</h3>
            <p className="text-sm text-green-100">Generate</p>
          </div>
        </Link>
      </div>

      {/* Stats Grid - Enhanced */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
          <StatCard
            title="Total Employees"
            value={mockWorkforceMetrics.totalEmployees}
            change={{ value: 12, label: 'from last month', positive: true }}
            icon={Users}
            iconBgColor="bg-gradient-to-br from-blue-400 to-blue-600"
            iconColor="text-white"
          />
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
          <StatCard
            title="Open Positions"
            value={mockWorkforceMetrics.openPositions}
            change={{ value: 5, label: 'from last week', positive: false }}
            icon={Briefcase}
            iconBgColor="bg-gradient-to-br from-amber-400 to-orange-600"
            iconColor="text-white"
          />
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
          <StatCard
            title="Forecast Accuracy"
            value={`${mockWorkforceMetrics.forecastAccuracy}%`}
            change={{ value: 2, label: 'improvement', positive: true }}
            icon={TrendingUp}
            iconBgColor="bg-gradient-to-br from-green-400 to-emerald-600"
            iconColor="text-white"
          />
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-red-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
          <StatCard
            title="At Risk"
            value={mockWorkforceMetrics.atRisk}
            change={{ value: 2, label: 'needs attention', positive: false }}
            icon={AlertTriangle}
            iconBgColor="bg-gradient-to-br from-red-400 to-red-600"
            iconColor="text-white"
          />
        </div>
      </div>

      {/* Charts Grid - Enhanced */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Workforce Growth Trend - Takes 2 columns */}
        <div className="lg:col-span-2 card p-8 border-2 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 font-display">
                Workforce Growth Trend
              </h3>
              <p className="text-sm text-slate-600 mt-1">Actual vs Target headcount</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-lg">
                6M
              </button>
              <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">
                1Y
              </button>
              <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">
                2Y
              </button>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={growthData}>
              <defs>
                <linearGradient id="colorEmployees" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis 
                dataKey="month" 
                stroke="#64748B"
                style={{ fontSize: '13px', fontWeight: 500 }}
              />
              <YAxis 
                stroke="#64748B"
                style={{ fontSize: '13px', fontWeight: 500 }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                  padding: '12px'
                }}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="circle"
              />
              <Area
                type="monotone"
                dataKey="employees"
                stroke="#3B82F6"
                strokeWidth={3}
                fill="url(#colorEmployees)"
                name="Actual"
              />
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="#10B981" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#10B981', r: 4 }}
                name="Target"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Department Pie Chart */}
        <div className="card p-6 border-2 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-xl font-bold text-slate-900 font-display mb-6">
            Department Distribution
          </h3>

          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={deptPieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {deptPieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-2 mt-4">
            {mockDepartmentStats.slice(0, 5).map((dept, idx) => (
              <div key={dept.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  ></div>
                  <span className="text-slate-700 font-medium">{dept.name}</span>
                </div>
                <span className="font-bold text-slate-900">{dept.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity - Enhanced */}
      <div className="card p-8 border-2 hover:shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 font-display">
              Recent Activity
            </h3>
            <p className="text-sm text-slate-600 mt-1">Latest workforce updates</p>
          </div>
          <Link 
            to="/activity" 
            className="text-sm text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 group"
          >
            View All 
            <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="space-y-3">
          {mockActivities.map((activity) => (
            <div 
              key={activity.id}
              className="flex items-start gap-4 p-5 rounded-xl hover:bg-gradient-to-r hover:from-slate-50 hover:to-transparent transition-all duration-200 border border-transparent hover:border-slate-200"
            >
              <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${getActivityColor(activity.type)} flex items-center justify-center text-xl shadow-lg`}>
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-900 text-base">
                  {activity.title}
                </p>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  {activity.description}
                </p>
                <p className="text-xs text-slate-500 mt-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                  {getTimeAgo(activity.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
