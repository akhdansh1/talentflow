import { useState } from 'react';
import { Boxes, TrendingUp, DollarSign, Users, AlertCircle } from 'lucide-react';

const Scenarios = () => {
  const [scenario, setScenario] = useState({
    name: 'Aggressive Growth',
    revenueGrowth: 50,
    headcountGrowth: 35,
    attritionRate: 15,
    budget: 5000000,
  });

  const calculateImpact = () => {
    const currentHeadcount = 247;
    const projectedHeadcount = Math.round(currentHeadcount * (1 + scenario.headcountGrowth / 100));
    const newHires = projectedHeadcount - currentHeadcount;
    const attritionLoss = Math.round(currentHeadcount * (scenario.attritionRate / 100));
    const totalHiring = newHires + attritionLoss;
    const avgCostPerHire = 15000;
    const totalCost = totalHiring * avgCostPerHire;
    const budgetUtilization = (totalCost / scenario.budget) * 100;

    return {
      projectedHeadcount,
      newHires,
      attritionLoss,
      totalHiring,
      totalCost,
      budgetUtilization,
      budgetRemaining: scenario.budget - totalCost,
    };
  };

  const impact = calculateImpact();

  const presetScenarios = [
    {
      name: 'Aggressive Growth',
      revenueGrowth: 50,
      headcountGrowth: 35,
      attritionRate: 15,
      budget: 5000000,
    },
    {
      name: 'Moderate Growth',
      revenueGrowth: 25,
      headcountGrowth: 20,
      attritionRate: 12,
      budget: 3000000,
    },
    {
      name: 'Conservative',
      revenueGrowth: 10,
      headcountGrowth: 8,
      attritionRate: 10,
      budget: 1500000,
    },
    {
      name: 'Cost Optimization',
      revenueGrowth: 15,
      headcountGrowth: 5,
      attritionRate: 8,
      budget: 1000000,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-display">Scenario Modeling</h1>
        <p className="text-slate-600 mt-1">
          Simulate business changes and their workforce implications with interactive modeling
        </p>
      </div>

      {/* Preset Scenarios */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {presetScenarios.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => setScenario(preset)}
            className={`card p-4 text-left hover:shadow-lg transition-all ${
              scenario.name === preset.name ? 'ring-2 ring-primary bg-blue-50' : ''
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <Boxes className={`h-5 w-5 ${scenario.name === preset.name ? 'text-primary' : 'text-slate-400'}`} />
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">{preset.name}</h3>
            <p className="text-xs text-slate-600">+{preset.revenueGrowth}% revenue</p>
          </button>
        ))}
      </div>

      {/* Scenario Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Controls */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-slate-900 font-display mb-6">
            Scenario Parameters
          </h3>

          <div className="space-y-6">
            {/* Scenario Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Scenario Name
              </label>
              <input
                type="text"
                value={scenario.name}
                onChange={(e) => setScenario({ ...scenario, name: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Revenue Growth */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Revenue Growth: {scenario.revenueGrowth}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={scenario.revenueGrowth}
                onChange={(e) => setScenario({ ...scenario, revenueGrowth: parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Headcount Growth */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Headcount Growth: {scenario.headcountGrowth}%
              </label>
              <input
                type="range"
                min="0"
                max="50"
                value={scenario.headcountGrowth}
                onChange={(e) => setScenario({ ...scenario, headcountGrowth: parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0%</span>
                <span>25%</span>
                <span>50%</span>
              </div>
            </div>

            {/* Attrition Rate */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Attrition Rate: {scenario.attritionRate}%
              </label>
              <input
                type="range"
                min="0"
                max="30"
                value={scenario.attritionRate}
                onChange={(e) => setScenario({ ...scenario, attritionRate: parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0%</span>
                <span>15%</span>
                <span>30%</span>
              </div>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Annual Budget ($)
              </label>
              <input
                type="number"
                value={scenario.budget}
                onChange={(e) => setScenario({ ...scenario, budget: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Impact Results */}
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-slate-600">Projected Headcount</p>
                <Users className="h-4 w-4 text-primary" />
              </div>
              <p className="text-3xl font-bold text-slate-900 font-display">
                {impact.projectedHeadcount}
              </p>
              <p className="text-xs text-green-600 mt-1">+{impact.newHires} new hires</p>
            </div>

            <div className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-slate-600">Total Hiring</p>
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <p className="text-3xl font-bold text-slate-900 font-display">
                {impact.totalHiring}
              </p>
              <p className="text-xs text-slate-600 mt-1">Inc. {impact.attritionLoss} replacements</p>
            </div>

            <div className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-slate-600">Total Cost</p>
                <DollarSign className="h-4 w-4 text-primary" />
              </div>
              <p className="text-3xl font-bold text-slate-900 font-display">
                ${(impact.totalCost / 1000000).toFixed(2)}M
              </p>
              <p className="text-xs text-slate-600 mt-1">@$15K per hire</p>
            </div>

            <div className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-slate-600">Budget Usage</p>
                <AlertCircle className="h-4 w-4 text-primary" />
              </div>
              <p className="text-3xl font-bold text-slate-900 font-display">
                {impact.budgetUtilization.toFixed(0)}%
              </p>
              <p className={`text-xs mt-1 ${impact.budgetUtilization > 100 ? 'text-red-600' : 'text-green-600'}`}>
                ${(Math.abs(impact.budgetRemaining) / 1000000).toFixed(2)}M {impact.budgetUtilization > 100 ? 'over' : 'remaining'}
              </p>
            </div>
          </div>

          {/* Budget Status */}
          <div className={`card p-6 ${impact.budgetUtilization > 100 ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'}`}>
            <h4 className="font-semibold text-slate-900 mb-3">Budget Analysis</h4>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-700">Budget Utilization</span>
                <span className="font-semibold">{impact.budgetUtilization.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${
                    impact.budgetUtilization > 100 ? 'bg-red-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${Math.min(impact.budgetUtilization, 100)}%` }}
                ></div>
              </div>
            </div>

            {impact.budgetUtilization > 100 ? (
              <div className="text-sm text-red-700">
                ⚠️ Budget exceeded by ${(Math.abs(impact.budgetRemaining) / 1000000).toFixed(2)}M. 
                Consider reducing headcount growth or increasing budget.
              </div>
            ) : (
              <div className="text-sm text-green-700">
                ✓ Within budget. ${(impact.budgetRemaining / 1000000).toFixed(2)}M available for contingencies.
              </div>
            )}
          </div>

          {/* Recommendations */}
          <div className="card p-6">
            <h4 className="font-semibold text-slate-900 mb-3">Scenario Insights</h4>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Hiring velocity: {Math.round(impact.totalHiring / 12)} positions per month
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Average monthly cost: ${((impact.totalCost / 12) / 1000).toFixed(0)}K
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Recommended lead time: {Math.ceil(impact.totalHiring / 10)} months to execute
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button className="btn-primary">Save Scenario</button>
        <button className="btn-secondary">Compare Scenarios</button>
        <button className="btn-secondary">Export Results</button>
      </div>
    </div>
  );
};

export default Scenarios;
