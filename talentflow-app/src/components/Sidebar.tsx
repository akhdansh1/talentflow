import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  TrendingUp, 
  Target, 
  Boxes,
  CheckCircle,
  FileText,
  Settings,
  HelpCircle,
  Sparkles
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Talent Inventory', href: '/talent-inventory', icon: Users },
  { name: 'Demand Forecasting', href: '/forecasting', icon: TrendingUp },
  { name: 'Gap Analysis', href: '/gap-analysis', icon: Target },
  { name: 'Scenario Modeling', href: '/scenarios', icon: Boxes },
  { name: 'Approvals', href: '/approvals', icon: CheckCircle },
  { name: 'Reports', href: '/reports', icon: FileText },
];

const secondaryNav = [
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Help & Support', href: '/help', icon: HelpCircle },
];

const Sidebar = () => {
  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 text-white flex flex-col shadow-2xl relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      
      {/* Logo */}
      <div className="relative p-6 border-b border-white/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl shadow-lg">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black font-display tracking-tight bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              TalentFlow
            </h1>
            <p className="text-xs text-blue-200/80 font-medium">Workforce Planning</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `group flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 relative overflow-hidden ${
                isActive
                  ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {/* Hover gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'opacity-100' : ''}`}></div>
                
                {/* Icon with gradient background */}
                <div className={`relative mr-3 p-2 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg' 
                    : 'bg-white/5 group-hover:bg-white/10'
                }`}>
                  <item.icon className="h-5 w-5" />
                </div>
                
                {/* Text */}
                <span className="relative">{item.name}</span>
                
                {/* Active indicator */}
                {isActive && (
                  <div className="absolute right-2 w-1.5 h-8 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"></div>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Secondary Navigation */}
      <div className="relative px-3 py-4 border-t border-white/10">
        <p className="px-4 text-xs font-bold text-blue-200/60 uppercase tracking-widest mb-3">
          Other
        </p>
        <div className="space-y-1">
          {secondaryNav.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className="group flex items-center px-4 py-3 text-sm font-semibold text-blue-100 rounded-xl hover:bg-white/10 hover:text-white transition-all duration-200 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative mr-3 p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-all duration-200">
                <item.icon className="h-5 w-5" />
              </div>
              <span className="relative">{item.name}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Bottom accent */}
      <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500"></div>
    </div>
  );
};

export default Sidebar;
