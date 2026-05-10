import React from 'react';

const StatsCard = ({ label, value, trend, icon: Icon, color = 'green' }) => {
  const colorClasses = {
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    blue: 'bg-blue-50 text-blue-600',
    yellow: 'bg-amber-50 text-amber-600',
  };

  return (
    <div className="stat-card group hover:shadow-md transition-all">
      <div className="flex items-center justify-between">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <Icon className="text-lg" />
        </div>
        {trend && (
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {trend}
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-pro-label text-slate-400 m-0">{label}</p>
        <h3 className="text-2xl font-black text-slate-800 m-0 mt-0.5">{value}</h3>
        <p className="text-[10px] text-slate-400 mt-1 font-medium italic group-hover:text-primary transition-colors cursor-default">from last month</p>
      </div>
    </div>
  );
};

export default StatsCard;
