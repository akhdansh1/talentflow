import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    label: string;
    positive?: boolean;
  };
  icon: LucideIcon;
  iconBgColor?: string;
  iconColor?: string;
}

const StatCard = ({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  iconBgColor = 'bg-gradient-to-br from-blue-400 to-blue-600', 
  iconColor = 'text-white' 
}: StatCardProps) => {
  return (
    <div className="relative stat-card group overflow-hidden">
      {/* Animated background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Shine effect on hover */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              {title}
            </p>
            <p className="text-4xl font-black text-slate-900 font-display">
              {value}
            </p>
          </div>
          <div className={`${iconBgColor} ${iconColor} p-4 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="h-7 w-7" />
          </div>
        </div>

        {change && (
          <div className="flex items-center space-x-2">
            <span 
              className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm ${
                change.positive 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' 
                  : 'bg-gradient-to-r from-red-500 to-red-600 text-white'
              }`}
            >
              {change.positive ? '↑' : '↓'} {Math.abs(change.value)}
            </span>
            <span className="text-xs text-slate-600 font-medium">{change.label}</span>
          </div>
        )}
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

export default StatCard;
