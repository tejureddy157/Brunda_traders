import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: number;
  trendLabel?: string;
  color?: 'amber' | 'blue' | 'green' | 'red' | 'purple' | 'orange' | 'gold';
  loading?: boolean;
}

const colorMap = {
  amber: { bg: 'bg-amber-50', icon: 'bg-amber-100 text-amber-600', border: 'border-amber-100', value: 'text-amber-700' },
  blue: { bg: 'bg-blue-50', icon: 'bg-blue-100 text-blue-600', border: 'border-blue-100', value: 'text-blue-700' },
  green: { bg: 'bg-[#E8F5EE]', icon: 'bg-[#2D6A4F]/20 text-[#2D6A4F]', border: 'border-[#A8D5B5]', value: 'text-[#2D6A4F]' },
  red: { bg: 'bg-red-50', icon: 'bg-red-100 text-red-600', border: 'border-red-100', value: 'text-red-700' },
  purple: { bg: 'bg-purple-50', icon: 'bg-purple-100 text-purple-600', border: 'border-purple-100', value: 'text-purple-700' },
  orange: { bg: 'bg-orange-50', icon: 'bg-orange-100 text-orange-600', border: 'border-orange-100', value: 'text-orange-700' },
  gold: { bg: 'bg-[#D4AF37]/10', icon: 'bg-[#D4AF37]/20 text-[#D4AF37]', border: 'border-[#D4AF37]/30', value: 'text-[#D4AF37]' },
};

export default function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendLabel,
  color = 'green',
  loading = false,
}: StatsCardProps) {
  const c = colorMap[color];

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-5 border border-stone-100 shadow-sm">
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-stone-200 rounded w-2/3" />
          <div className="h-8 bg-stone-200 rounded w-1/2" />
          <div className="h-3 bg-stone-100 rounded w-3/4" />
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl p-5 border ${c.border} shadow-sm hover:shadow-md transition-shadow duration-200 group`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${c.icon} group-hover:scale-110 transition-transform duration-200`}>
          <Icon size={20} />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            trend >= 0 ? 'bg-[#E8F5EE] text-[#2D6A4F]' : 'bg-red-50 text-red-500'
          }`}>
            {trend >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className={`text-2xl font-bold leading-none ${c.value}`}>{value}</p>
        <p className="text-sm font-medium text-stone-500">{title}</p>
        {(subtitle || trendLabel) && (
          <p className="text-xs text-stone-400">{subtitle ?? trendLabel}</p>
        )}
      </div>
    </div>
  );
}
