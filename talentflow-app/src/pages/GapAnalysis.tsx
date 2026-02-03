import { Target, TrendingUp, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { mockSkillGaps } from '../data/mockData';

const GapAnalysis = () => {
  // Comparison data
  const comparisonData = [
    { department: 'Engineering', current: 87, required: 102, gap: 15 },
    { department: 'Sales', current: 62, required: 72, gap: 10 },
    { department: 'Product', current: 32, required: 41, gap: 9 },
    { department: 'Operations', current: 45, required: 51, gap: 6 },
    { department: 'CS', current: 21, required: 27, gap: 6 },
  ];

  const totalGap = comparisonData.reduce((sum, dept) => sum + dept.gap, 0);
  const avgGapPercentage = Math.round((totalGap / comparisonData.reduce((sum, d) => sum + d.current, 0)) * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-display">Gap Analysis</h1>
        <p className="text-slate-600 mt-1">
          Visual comparison between current and future state with actionable recommendations
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-slate-600">Total Headcount Gap</p>
            <Target className="h-5 w-5 text-red-500" />
          </div>
          <p className="text-4xl font-bold text-slate-900 font-display">{totalGap}</p>
          <p className="text-sm text-red-600 font-medium mt-2">Positions needed</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-slate-600">Gap Percentage</p>
            <TrendingUp className="h-5 w-5 text-amber-500" />
          </div>
          <p className="text-4xl font-bold text-slate-900 font-display">{avgGapPercentage}%</p>
          <p className="text-sm text-slate-500 mt-2">vs current workforce</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-slate-600">Critical Skills</p>
            <AlertCircle className="h-5 w-5 text-primary" />
          </div>
          <p className="text-4xl font-bold text-slate-900 font-display">
            {mockSkillGaps.filter(s => s.priority === 'High').length}
          </p>
          <p className="text-sm text-slate-500 mt-2">High priority gaps</p>
        </div>
      </div>

      {/* Department Gap Chart */}
      <div className="card p-6">
        <h3 className="text-lg font-bold text-slate-900 font-display mb-6">
          Headcount Gap by Department
        </h3>

        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="department" stroke="#64748b" style={{ fontSize: '12px' }} />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Legend />
            <Bar dataKey="current" fill="#10B981" name="Current" radius={[4, 4, 0, 0]} />
            <Bar dataKey="required" fill="#3B82F6" name="Required" radius={[4, 4, 0, 0]} />
            <Bar dataKey="gap" fill="#EF4444" name="Gap" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Skill Gaps Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Critical Skill Gaps */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-slate-900 font-display mb-4">
            Critical Skill Gaps
          </h3>

          <div className="space-y-4">
            {mockSkillGaps
              .filter(gap => gap.priority === 'High')
              .map((gap, idx) => (
                <div key={idx} className="border border-red-200 rounded-lg p-4 bg-red-50">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-slate-900">{gap.skill}</h4>
                    <span className="px-2 py-1 text-xs font-semibold rounded border bg-red-100 text-red-800 border-red-200">
                      {gap.priority} Priority
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Current</p>
                      <p className="text-lg font-bold text-slate-900">{gap.current}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Required</p>
                      <p className="text-lg font-bold text-slate-900">{gap.required}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Gap</p>
                      <p className="text-lg font-bold text-red-600">-{gap.gap}</p>
                    </div>
                  </div>

                  <div className="w-full bg-red-200 rounded-full h-2">
                    <div
                      className="bg-red-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(gap.current / gap.required) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-slate-900 font-display mb-4">
            Recommendations
          </h3>

          <div className="space-y-4">
            <div className="border-l-4 border-red-500 bg-red-50 p-4 rounded">
              <h4 className="font-semibold text-slate-900 mb-2">Immediate Actions</h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Start recruitment for 3 DevOps engineers immediately
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Launch Data Science hiring campaign (2-3 positions)
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Consider contractor support for critical gaps
                </li>
              </ul>
            </div>

            <div className="border-l-4 border-amber-500 bg-amber-50 p-4 rounded">
              <h4 className="font-semibold text-slate-900 mb-2">Medium-Term Actions</h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex items-start">
                  <span className="text-amber-500 mr-2">•</span>
                  Upskill existing engineers in DevOps practices
                </li>
                <li className="flex items-start">
                  <span className="text-amber-500 mr-2">•</span>
                  Create mentorship program for Product Managers
                </li>
                <li className="flex items-start">
                  <span className="text-amber-500 mr-2">•</span>
                  Expand UI/UX design team capacity
                </li>
              </ul>
            </div>

            <div className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded">
              <h4 className="font-semibold text-slate-900 mb-2">Strategic Initiatives</h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  Partner with coding bootcamps for talent pipeline
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  Develop internal training programs
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  Build employer brand to attract top talent
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button className="btn-primary">Generate Hiring Plan</button>
        <button className="btn-secondary">Export Report</button>
        <button className="btn-secondary">Share with Team</button>
      </div>
    </div>
  );
};

export default GapAnalysis;
