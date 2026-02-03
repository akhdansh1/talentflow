import { FileText, Download, Calendar, TrendingUp } from 'lucide-react';

const Reports = () => {
  const reports = [
    {
      id: 1,
      title: 'Monthly Workforce Report',
      description: 'Comprehensive overview of workforce metrics and trends',
      date: '2026-01-01',
      type: 'Monthly',
      category: 'Workforce Analytics',
    },
    {
      id: 2,
      title: 'Q1 2026 Forecast Analysis',
      description: 'Detailed forecast accuracy and predictions for next quarter',
      date: '2026-01-05',
      type: 'Quarterly',
      category: 'Forecasting',
    },
    {
      id: 3,
      title: 'Skill Gap Analysis Report',
      description: 'Current skill gaps and recommendations for training',
      date: '2026-01-08',
      type: 'Ad-hoc',
      category: 'Gap Analysis',
    },
    {
      id: 4,
      title: 'Attrition Risk Assessment',
      description: 'Employees at risk and retention recommendations',
      date: '2026-01-10',
      type: 'Monthly',
      category: 'Risk Management',
    },
    {
      id: 5,
      title: 'Department Headcount Summary',
      description: 'Current headcount breakdown by department and level',
      date: '2026-01-12',
      type: 'Weekly',
      category: 'Workforce Analytics',
    },
  ];

  const reportTemplates = [
    'Workforce Summary',
    'Forecast Report',
    'Gap Analysis',
    'Scenario Comparison',
    'Executive Summary',
    'Department Breakdown',
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-display">Reports</h1>
        <p className="text-slate-600 mt-1">
          Generate and export comprehensive workforce planning reports
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="card p-6 text-left hover:shadow-lg transition-all hover:scale-105">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-primary rounded-lg">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Generate Report</h3>
              <p className="text-sm text-slate-600">Create custom report</p>
            </div>
          </div>
        </button>

        <button className="card p-6 text-left hover:shadow-lg transition-all hover:scale-105">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 text-secondary rounded-lg">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Schedule Report</h3>
              <p className="text-sm text-slate-600">Automated delivery</p>
            </div>
          </div>
        </button>

        <button className="card p-6 text-left hover:shadow-lg transition-all hover:scale-105">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Analytics Dashboard</h3>
              <p className="text-sm text-slate-600">Interactive insights</p>
            </div>
          </div>
        </button>
      </div>

      {/* Report Templates */}
      <div className="card p-6">
        <h3 className="text-lg font-bold text-slate-900 font-display mb-4">
          Report Templates
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {reportTemplates.map((template, idx) => (
            <button
              key={idx}
              className="p-3 border-2 border-slate-200 rounded-lg hover:border-primary hover:bg-blue-50 transition-all text-sm font-medium text-slate-700 hover:text-primary"
            >
              {template}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <div className="card">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 font-display">Recent Reports</h3>
        </div>

        <div className="divide-y divide-slate-200">
          {reports.map((report) => (
            <div
              key={report.id}
              className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between"
            >
              <div className="flex items-start gap-4 flex-1">
                <div className="p-3 bg-slate-100 rounded-lg">
                  <FileText className="h-5 w-5 text-slate-600" />
                </div>

                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900 mb-1">{report.title}</h4>
                  <p className="text-sm text-slate-600 mb-2">{report.description}</p>

                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
                      {report.type}
                    </span>
                    <span>{report.category}</span>
                    <span>Generated: {report.date}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                  <Download className="h-5 w-5 text-slate-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Export Options */}
      <div className="card p-6 bg-slate-50">
        <h4 className="font-semibold text-slate-900 mb-3">Export Formats</h4>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors">
            📄 PDF
          </button>
          <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors">
            📊 Excel
          </button>
          <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors">
            📑 Word
          </button>
          <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors">
            💾 CSV
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
