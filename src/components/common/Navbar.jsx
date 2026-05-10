import React, { Fragment } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react';
import { FaLeaf, FaSearch, FaUserCircle, FaSignOutAlt, FaImage, FaUser } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <FaLeaf className="text-xl" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-black text-slate-800 tracking-tight m-0 leading-none">Volume Table</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Forest Department</p>
          </div>
        </div>

        {/* SEARCH BAR (Center) */}
        <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
          <input 
            type="text" 
            placeholder="Search trees, officers, locations..."
            className="w-full bg-slate-100/50 border border-transparent focus:bg-white focus:border-primary/30 py-2 pl-12 pr-4 rounded-full text-sm outline-none transition-all placeholder:text-slate-400"
          />
        </div>

        {/* USER PROFILE */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:text-right">
            <p className="text-sm font-bold text-slate-800 m-0 leading-none">{user?.name}</p>
            <p className="text-[10px] font-medium text-slate-500 m-0 mt-0.5">{user?.role}</p>
          </div>
          
          <Menu as="div" className="relative">
            <MenuButton className="flex items-center">
              {user?.avatar ? (
                <img src={user.avatar} alt="Profile" className="w-10 h-10 rounded-full border-2 border-slate-100 hover:border-primary transition-colors" />
              ) : (
                <FaUserCircle className="text-3xl text-slate-300" />
              )}
            </MenuButton>

            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <MenuItems className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl bg-white shadow-2xl ring-1 ring-black/5 focus:outline-none p-1 border border-slate-100">
                <div className="px-3 py-2 border-b border-slate-50 mb-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Division</p>
                  <p className="text-xs font-bold text-slate-700">{user?.division}</p>
                </div>
                
                <MenuItem>
                  {({ active }) => (
                    <button className={`${active ? 'bg-slate-50 text-primary' : 'text-slate-700'} group flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors gap-3`}>
                      <FaUser className="text-slate-400 group-hover:text-primary" />
                      My Profile
                    </button>
                  )}
                </MenuItem>
                <MenuItem>
                  {({ active }) => (
                    <button className={`${active ? 'bg-slate-50 text-primary' : 'text-slate-700'} group flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors gap-3`}>
                      <FaImage className="text-slate-400 group-hover:text-primary" />
                      Digital Records
                    </button>
                  )}
                </MenuItem>
                
                <div className="h-px bg-slate-50 my-1 mx-1" />
                
                <MenuItem>
                  {({ active }) => (
                    <button 
                      onClick={logout}
                      className={`${active ? 'bg-red-50 text-red-600' : 'text-slate-700'} group flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors gap-3`}
                    >
                      <FaSignOutAlt className="text-slate-400 group-hover:text-red-600" />
                      Sign Out
                    </button>
                  )}
                </MenuItem>
              </MenuItems>
            </Transition>
          </Menu>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
