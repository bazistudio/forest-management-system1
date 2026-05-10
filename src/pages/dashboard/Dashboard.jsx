import React from 'react';
import { useAuth, ROLES } from '../../context/AuthContext';
import StatsCard from '../../components/dashboard/StatsCard';
import VolumeCalculator from '../../components/dashboard/VolumeCalculator';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import { 
  FaTree, FaExclamationCircle, FaPlusCircle, FaShieldAlt, FaUsers, 
  FaMapMarkerAlt, FaCalendarAlt, FaFileExport, FaFilePdf, FaFileExcel 
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === ROLES.ADMIN;

  const handleExport = (type) => {
    toast.success(`${type} Export started... Preparing official document.`, {
      icon: type === 'PDF' ? <FaFilePdf className="text-red-500" /> : <FaFileExcel className="text-green-600" />,
      style: { borderRadius: '10px', background: '#333', color: '#fff' }
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 mt-16 space-y-8">
      
      {/* WELCOME SECTION */}
      <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white border-none p-8 shadow-lg shadow-primary-900/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold m-0 text-white">Welcome back, {user?.name.split(' ')[0]}</h1>
            <p className="text-white/80 font-medium flex items-center gap-2">
              <FaUsers className="text-white/40" />
              {user?.role} • {user?.division}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {/* ADMIN ACTIONS: EXPORT */}
            {isAdmin && (
              <div className="flex gap-2 mr-4 border-r border-white/10 pr-4">
                <button 
                  onClick={() => handleExport('PDF')}
                  className="bg-white/10 hover:bg-white/20 p-2.5 rounded-lg transition-colors flex items-center gap-2 text-xs font-bold"
                  title="Export PDF Report"
                >
                  <FaFilePdf /> PDF
                </button>
                <button 
                  onClick={() => handleExport('Excel')}
                  className="bg-white/10 hover:bg-white/20 p-2.5 rounded-lg transition-colors flex items-center gap-2 text-xs font-bold"
                  title="Export Excel Report"
                >
                  <FaFileExcel /> Excel
                </button>
              </div>
            )}

            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg flex items-center gap-3 border border-white/10">
              <FaMapMarkerAlt className="text-white/60" />
              <div className="text-left">
                <p className="text-pro-label !text-white/40 leading-none">Location</p>
                <p className="text-sm font-semibold">Northern Range</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg flex items-center gap-3 border border-white/10">
              <FaCalendarAlt className="text-white/60" />
              <div className="text-left">
                <p className="text-pro-label !text-white/40 leading-none">Date</p>
                <p className="text-sm font-semibold">{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatsCard label="Total Trees" value="24,582" trend="+12%" icon={FaTree} color="green" />
        <StatsCard label="Damaged Trees" value="142" trend="+4%" icon={FaExclamationCircle} color="red" />
        <StatsCard label="New Saplings" value="850" trend="+18%" icon={FaPlusCircle} color="blue" />
        <StatsCard label="Theft Reports" value="12" trend="-5%" icon={FaShieldAlt} color="yellow" />
        <StatsCard label="Active Officers" value="48" icon={FaUsers} color="blue" />
      </div>

      {/* MAIN CONTENT: CALCULATOR & ACTIVITY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <VolumeCalculator />
        </div>
        <div className="lg:col-span-1">
          <ActivityFeed />
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
