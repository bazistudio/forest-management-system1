import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Dashboard from './pages/dashboard/Dashboard';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-50 font-inter">
        <Toaster position="top-right" />
        <Navbar />
        <main className="animate-in fade-in duration-700">
          <Dashboard />
        </main>
        
        {/* FOOTER */}
        <footer className="max-w-7xl mx-auto px-4 py-12 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            © 2026 Forest Department • Volume Table Monitoring System v2.4
          </p>
          <p className="text-slate-300 text-[10px] mt-2">
            Professional internal software for government use only. Authorized access required.
          </p>
        </footer>
      </div>
    </AuthProvider>
  );
}

export default App;
