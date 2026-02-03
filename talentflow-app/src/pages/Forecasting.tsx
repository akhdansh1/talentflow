import { TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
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
} from 'recharts';
import { mockSkillGaps } from '../data/mockData';

const Forecasting = () => {
  // Extended forecast data with confidence intervals
  const forecastData = [
    { month: 'Jan', actual: 235, predicted: 237, lower: 232, upper: 242 },
    { month: 'Feb', actual: 240, predicted: 242, lower: 237, upper: 247 },
    { month: 'Mar', actual: 245, predicted: 247, lower: 242, upper: 252 },
    { month: 'Apr', actual: 247, predicted: 248, lower: 243, upper: 253 },
    { month: 'May', actual: null, predicted: 253, lower: 248, upper: 258 },
    { month: 'Jun', actual: null, predicted: 258, lower: 253, upper: 263 },
    { month: 'Jul', actual: null, predicted: 263, lower: 258, upper: 268 },
    { month: 'Aug', actual: null, predicted: 268, lower: 263, upper: 273 },
  ];

  const departmentForecast = [
    { department: 'Engineering', current: 87, q2: 92, q3: 97, q4: 102 },
    { department: 'Sales', current: 62, q2: 65, q3: 68, q4: 72 },
    { department: 'Operations', current: 45, q2: 47, q3: 49, q4: 51 },
    { department: 'Product', current: 32, q2: 35, q3: 38, q4: 41 },
    { department: 'CS', current: 21, q2: 23, q3: 25, q4: 27 },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Low':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-display">
          Demand Forecasting
        </h1>
        <p className="text-slate-600 mt-1">
          AI-powered predictions of workforce needs for 3-5 year planning horizons
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-slate-600">Current Headcount</p>
            <CheckCircle className="h-5 w-5 text-green-500" />
          </div>
          <p className="text-4xl font-bold text-slate-900 font-display">247</p>
          <p className="text-sm text-slate-500 mt-2">As of April 2026</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-slate-600">6-Month Forecast</p>
            <TrendingUp className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-4xl font-bold text-slate-900 font-display">268</p>
          <p className="text-sm text-green-600 font-medium mt-2">+21 (+8.5%)</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-slate-600">Forecast Accuracy</p>
            <AlertCircle className="h-5 w-5 text-primary" />
          </div>
          <p className="text-4xl font-bold text-slate-900 font-display">94%</p>
          <p className="text-sm text-slate-500 mt-2">Based on last 12 months</p>
        </div>
      </div>

      {/* Main Forecast Chart */}
      <div className="card p-6">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-slate-900 font-display">
            Workforce Forecast with Confidence Intervals
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Historical data (solid line) vs AI predictions (dotted line) with confidence range (shaded area)
          </p>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="month"
              stroke="#64748b"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#64748b"
              style={{ fontSize: '12px' }}
              domain={[220, 280]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Legend />
            
            {/* Confidence Interval Area */}
            <Area
              type="monotone"
              dataKey="upper"
              stackId="1"
              stroke="none"
              fill="#BFDBFE"
              fillOpacity={0.3}
              name="Upper Bound"
            />
            <Area
              type="monotone"
              dataKey="lower"
              stackId="1"
              stroke="none"
              fill="#BFDBFE"
              fillOpacity={0.3}
              name="Lower Bound"
            />

            {/* Actual Line */}
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#10B981"
              strokeWidth={3}
              dot={{ fill: '#10B981', r: 5 }}
              name="Actual"
            />

            {/* Predicted Line */}
            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#3B82F6"
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={{ fill: '#3B82F6', r: 5 }}
              name="Predicted"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Department Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Forecast Table */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-slate-900 font-display mb-4">
            Forecast by Department
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 text-sm font-semibold text-slate-600">
                    Department
                  </th>
                  <th className="text-center py-3 text-sm font-semibold text-slate-600">
                    Current
                  </th>
                  <th className="text-center py-3 text-sm font-semibold text-slate-600">
                    Q2
                  </th>
                  <th className="text-center py-3 text-sm font-semibold text-slate-600">
                    Q3
                  </th>
                  <th className="text-center py-3 text-sm font-semibold text-slate-600">
                    Q4
                  </th>
                  <th className="text-center py-3 text-sm font-semibold text-slate-600">
                    Growth
                  </th>
                </tr>
              </thead>
              <tbody>
                {departmentForecast.map((dept, idx) => {
                  const growth = Math.round(((dept.q4 - dept.current) / dept.current) * 100);
                  return (
                    <tr
                      key={idx}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="py-3 text-sm font-medium text-slate-900">
                        {dept.department}
                      </td>
                      <td className="text-center py-3 text-sm text-slate-900">
                        {dept.current}
                      </td>
                      <td className="text-center py-3 text-sm text-slate-600">
                        {dept.q2}
                      </td>
                      <td className="text-center py-3 text-sm text-slate-600">
                        {dept.q3}
                      </td>
                      <td className="text-center py-3 text-sm text-slate-600">
                        {dept.q4}
                      </td>
                      <td className="text-center py-3">
                        <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">
                          +{growth}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Skill Gaps */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-slate-900 font-display mb-4">
            Identified Skill Gaps
          </h3>

          <div className="space-y-4">
            {mockSkillGaps.map((gap, idx) => (
              <div key={idx} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-slate-900">{gap.skill}</h4>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded border ${getPriorityColor(
                      gap.priority
                    )}`}
                  >
                    {gap.priority}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Current</p>
                    <p className="font-bold text-slate-900">{gap.current}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Required</p>
                    <p className="font-bold text-slate-900">{gap.required}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Gap</p>
                    <p className="font-bold text-red-600">-{gap.gap}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${(gap.current / gap.required) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="card p-6 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <TrendingUp className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-slate-900 mb-2">
              Forecast Updated Successfully
            </h4>
            <p className="text-sm text-slate-600 mb-4">
              Based on your current growth trajectory and market trends, we recommend
              starting recruitment for DevOps and Data Science positions in Q2 to avoid
              skill gaps.
            </p>
            <div className="flex gap-3">
              <button className="btn-primary">
                Generate Hiring Plan
              </button>
              <button className="btn-secondary">
                Export Forecast
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forecasting;
