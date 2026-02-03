import { CheckCircle, Clock, XCircle, FileText } from 'lucide-react';

const Approvals = () => {
  const approvals = [
    {
      id: 1,
      title: 'New Senior Software Engineer - Engineering',
      requester: 'John Davis',
      date: '2026-01-10',
      status: 'pending',
      department: 'Engineering',
      salary: '$125,000',
    },
    {
      id: 2,
      title: 'Marketing Manager - Sales & Marketing',
      requester: 'Lisa Anderson',
      date: '2026-01-09',
      status: 'approved',
      department: 'Sales & Marketing',
      salary: '$98,000',
    },
    {
      id: 3,
      title: 'Product Manager - Product',
      requester: 'Sarah Miller',
      date: '2026-01-08',
      status: 'pending',
      department: 'Product',
      salary: '$135,000',
    },
    {
      id: 4,
      title: 'DevOps Engineer - Engineering',
      requester: 'Robert Patel',
      date: '2026-01-05',
      status: 'rejected',
      department: 'Engineering',
      salary: '$130,000',
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-amber-100 text-amber-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-amber-600" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <FileText className="h-5 w-5 text-slate-600" />;
    }
  };

  const pendingCount = approvals.filter(a => a.status === 'pending').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-display">Approvals</h1>
        <p className="text-slate-600 mt-1">
          Review and approve workforce planning requests with digital approval workflows
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4 text-center">
          <p className="text-3xl font-bold text-amber-600 font-display">{pendingCount}</p>
          <p className="text-sm text-slate-600 mt-1">Pending Approval</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-3xl font-bold text-green-600 font-display">
            {approvals.filter(a => a.status === 'approved').length}
          </p>
          <p className="text-sm text-slate-600 mt-1">Approved</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-3xl font-bold text-red-600 font-display">
            {approvals.filter(a => a.status === 'rejected').length}
          </p>
          <p className="text-sm text-slate-600 mt-1">Rejected</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-3xl font-bold text-primary font-display">{approvals.length}</p>
          <p className="text-sm text-slate-600 mt-1">Total Requests</p>
        </div>
      </div>

      {/* Approvals List */}
      <div className="card">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 font-display">Recent Requests</h3>
        </div>

        <div className="divide-y divide-slate-200">
          {approvals.map((approval) => (
            <div key={approval.id} className="p-6 hover:bg-slate-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {getStatusIcon(approval.status)}
                    <h4 className="font-semibold text-slate-900">{approval.title}</h4>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mt-3">
                    <div>
                      <p className="text-slate-500 text-xs mb-1">Requester</p>
                      <p className="text-slate-900 font-medium">{approval.requester}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-1">Department</p>
                      <p className="text-slate-900 font-medium">{approval.department}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-1">Salary</p>
                      <p className="text-slate-900 font-medium">{approval.salary}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-1">Date</p>
                      <p className="text-slate-900 font-medium">{approval.date}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 ml-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(approval.status)}`}>
                    {approval.status.charAt(0).toUpperCase() + approval.status.slice(1)}
                  </span>

                  {approval.status === 'pending' && (
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded hover:bg-green-700 transition-colors">
                        Approve
                      </button>
                      <button className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded hover:bg-red-700 transition-colors">
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button className="btn-primary">New Request</button>
        <button className="btn-secondary">Export History</button>
      </div>
    </div>
  );
};

export default Approvals;
