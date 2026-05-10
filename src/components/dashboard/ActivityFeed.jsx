import React from 'react';
import { FaPlusCircle, FaExclamationTriangle, FaFileAlt, FaSyncAlt } from 'react-icons/fa';

const activities = [
  {
    id: 1,
    type: 'creation',
    title: 'New Shisham tree recorded at Canal Side RD 14/2.',
    time: '12 mins ago',
    officer: 'Officer K. Rahman',
    icon: FaPlusCircle,
    color: 'text-green-600 bg-green-50'
  },
  {
    id: 2,
    type: 'alert',
    title: 'Tree damage reported at Road Side RD 42/5 due to construction.',
    time: '2 hours ago',
    officer: 'Officer S. Singh',
    icon: FaExclamationTriangle,
    color: 'text-amber-600 bg-amber-50'
  },
  {
    id: 3,
    type: 'report',
    title: 'Illegal felling attempt near Forest Range RD 102.',
    time: '5 hours ago',
    officer: 'Security Team',
    icon: FaFileAlt,
    color: 'text-red-600 bg-red-50'
  },
  {
    id: 4,
    type: 'update',
    title: 'Girth verification completed for Eucalyptus block at RD 12/4.',
    time: '1 day ago',
    officer: 'Field Staff',
    icon: FaSyncAlt,
    color: 'text-blue-600 bg-blue-50'
  }
];

const ActivityFeed = () => {
  return (
    <div className="card h-full bg-slate-50/50 border-slate-200">
      <div className="p-5 border-b border-slate-200 bg-white flex items-center justify-between">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-800 m-0">Recent Activity</h3>
        <button className="text-[10px] font-bold text-primary hover:underline uppercase">View All</button>
      </div>
      
      <div className="p-5 space-y-6">
        {activities.map((activity) => (
          <div key={activity.id} className="flex gap-4 relative">
            {/* Timeline Line */}
            {activity.id !== activities.length && (
              <div className="absolute left-[15px] top-[30px] bottom-[-24px] w-[1px] bg-slate-200"></div>
            )}
            
            <div className={`p-2 rounded-lg h-fit ${activity.color} z-10`}>
              <activity.icon className="text-xs" />
            </div>
            
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-800 leading-snug">{activity.title}</h4>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-slate-400 uppercase">{activity.time}</span>
                <span className="text-slate-300">•</span>
                <span className="text-[10px] font-black text-primary-600 uppercase tracking-tighter">{activity.officer}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
