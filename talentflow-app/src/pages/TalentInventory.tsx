import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { mockEmployees } from '../data/mockData';

const TalentInventory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  const filteredEmployees = mockEmployees.filter((emp) => {
    const matchesSearch = 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesDepartment = 
      selectedDepartment === 'all' || emp.department === selectedDepartment;
    
    const matchesLevel = 
      selectedLevel === 'all' || emp.level === selectedLevel;

    return matchesSearch && matchesDepartment && matchesLevel;
  });

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'Excellent':
        return 'text-green-600';
      case 'Good':
        return 'text-blue-600';
      case 'Satisfactory':
        return 'text-amber-600';
      default:
        return 'text-red-600';
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'bg-green-100 text-green-800';
      case 'Medium':
        return 'bg-amber-100 text-amber-800';
      case 'High':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  // Calculate stats
  const totalEmployees = mockEmployees.length;
  const departments = Array.from(new Set(mockEmployees.map(e => e.department))).length;
  const uniqueSkills = Array.from(new Set(mockEmployees.flatMap(e => e.skills))).length;
  const avgTenure = (mockEmployees.reduce((sum, e) => sum + e.tenure, 0) / totalEmployees).toFixed(1);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-display">
          Talent Inventory
        </h1>
        <p className="text-slate-600 mt-1">
          Complete workforce visibility with demographics, skills, and performance tracking
        </p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="card p-4 text-center">
          <p className="text-3xl font-bold text-primary font-display">{totalEmployees}</p>
          <p className="text-sm text-slate-600 mt-1">Total Employees</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-3xl font-bold text-primary font-display">{departments}</p>
          <p className="text-sm text-slate-600 mt-1">Departments</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-3xl font-bold text-primary font-display">{uniqueSkills}</p>
          <p className="text-sm text-slate-600 mt-1">Unique Skills</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-3xl font-bold text-primary font-display">{avgTenure}</p>
          <p className="text-sm text-slate-600 mt-1">Avg Years Tenure</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-3xl font-bold text-primary font-display">89%</p>
          <p className="text-sm text-slate-600 mt-1">Engagement Score</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, role, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Department Filter */}
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
          >
            <option value="all">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Sales & Marketing">Sales & Marketing</option>
            <option value="Operations">Operations</option>
            <option value="Product">Product</option>
            <option value="Customer Success">Customer Success</option>
            <option value="Design">Design</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
          </select>

          {/* Level Filter */}
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
          >
            <option value="all">All Levels</option>
            <option value="Executive">Executive</option>
            <option value="Senior">Senior</option>
            <option value="Mid-level">Mid-level</option>
            <option value="Junior">Junior</option>
            <option value="Intern">Intern</option>
          </select>

          <button className="btn-primary whitespace-nowrap">
            <Filter className="inline h-4 w-4 mr-2" />
            Apply Filters
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-slate-600">
        Showing <span className="font-semibold">{filteredEmployees.length}</span> of{' '}
        <span className="font-semibold">{totalEmployees}</span> employees
      </div>

      {/* Employee Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map((employee) => (
          <div
            key={employee.id}
            className="card p-6 hover:shadow-lg transition-all duration-200 cursor-pointer group"
          >
            {/* Header */}
            <div className="flex gap-4 mb-4">
              <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary-light to-primary flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                {getInitials(employee.name)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 truncate group-hover:text-primary transition-colors">
                  {employee.name}
                </h3>
                <p className="text-sm text-slate-600 truncate">{employee.role}</p>
                <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-primary text-xs font-medium rounded">
                  {employee.department}
                </span>
              </div>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mb-4">
              {employee.skills.slice(0, 4).map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded"
                >
                  {skill}
                </span>
              ))}
              {employee.skills.length > 4 && (
                <span className="px-2 py-1 bg-slate-100 text-slate-500 text-xs rounded">
                  +{employee.skills.length - 4}
                </span>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              <div className="text-center">
                <p className="text-xs text-slate-500 uppercase mb-1">Performance</p>
                <p className={`text-sm font-bold ${getPerformanceColor(employee.performance)}`}>
                  {employee.performance}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500 uppercase mb-1">Tenure</p>
                <p className="text-sm font-bold text-slate-900">
                  {employee.tenure} yrs
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500 uppercase mb-1">Risk</p>
                <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${getRiskBadge(employee.riskLevel)}`}>
                  {employee.riskLevel}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredEmployees.length === 0 && (
        <div className="card p-12 text-center">
          <p className="text-slate-500 text-lg">
            No employees found matching your criteria
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedDepartment('all');
              setSelectedLevel('all');
            }}
            className="mt-4 btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default TalentInventory;
