import React from 'react';

interface KpiCardProps {
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down';
  icon: React.ReactNode;
}

const KpiCard: React.FC<KpiCardProps> = ({ label, value, change, trend, icon }) => {
  return (
    <div className="bg-white overflow-hidden shadow-sm rounded-xl border border-slate-200 p-4 sm:p-5 lg:p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center">
        <div className="flex-shrink-0 bg-indigo-50 rounded-lg p-2.5 sm:p-3 text-indigo-600">
          {icon}
        </div>
        <div className="ml-4 sm:ml-5 w-0 flex-1 min-w-0">
          <dl>
            <dt className="text-sm font-medium text-slate-500 truncate">{label}</dt>
            <dd className="flex flex-wrap items-baseline gap-x-2">
              <div className="text-xl sm:text-2xl font-bold text-slate-900">{value}</div>
              <div className={`flex items-baseline text-sm font-semibold ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {trend === 'up' ? '↑' : '↓'}
                <span className="ml-1">{Math.abs(change)}%</span>
              </div>
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default KpiCard;
