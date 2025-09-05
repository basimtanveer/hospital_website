import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  Shield,
  Trophy,
  Calendar,
  UserCircle,
  MapPin,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Settings,
  BarChart3,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const { user, role, signOut } = useAuth();

  const menuItems = [
    {
      title: 'Dashboard',
      icon: LayoutDashboard,
      path: '/dashboard',
      roles: ['superadmin', 'admin', 'player'],
    },
    {
      title: 'Users',
      icon: Users,
      path: '/users',
      roles: ['superadmin'],
    },
    {
      title: 'Clubs',
      icon: Shield,
      path: '/clubs',
      roles: ['superadmin', 'admin'],
    },
    {
      title: 'Players',
      icon: UserCircle,
      path: '/players',
      roles: ['superadmin', 'admin', 'player'],
    },
    {
      title: 'Matches',
      icon: Calendar,
      path: '/matches',
      roles: ['superadmin', 'admin', 'player'],
    },
    {
      title: 'Grounds',
      icon: MapPin,
      path: '/grounds',
      roles: ['superadmin', 'admin'],
    },
    {
      title: 'Statistics',
      icon: BarChart3,
      path: '/players/stats',
      roles: ['superadmin', 'admin', 'player'],
    },
    {
      title: 'Profile',
      icon: Settings,
      path: '/profile',
      roles: ['superadmin', 'admin', 'player'],
    },
  ];

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(role)
  );

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 256 : 80 }}
        className={cn(
          "fixed top-0 left-0 z-50 h-full bg-gradient-to-b from-purple-900 via-purple-800 to-indigo-900",
          "shadow-2xl transition-all duration-300",
          isOpen ? "w-64" : "w-20"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <motion.div
              animate={{ opacity: isOpen ? 1 : 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              {isOpen && (
                <span className="text-white font-bold text-xl">Cricket Club</span>
              )}
            </motion.div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:bg-white/10 p-1 rounded-lg transition-colors hidden lg:block"
            >
              {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
          </div>

          {/* User Info */}
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-4 border-b border-white/10"
            >
              <div className="text-white">
                <p className="font-semibold">{user?.name}</p>
                <p className="text-xs text-white/70 capitalize">{role}</p>
              </div>
            </motion.div>
          )}

          {/* Menu Items */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {filteredMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                    "hover:bg-white/10 group",
                    isActive && "bg-white/20 shadow-lg"
                  )}
                >
                  <Icon 
                    className={cn(
                      "flex-shrink-0 transition-colors",
                      isActive ? "text-white" : "text-white/70 group-hover:text-white"
                    )}
                    size={20}
                  />
                  {isOpen && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={cn(
                        "text-sm font-medium transition-colors",
                        isActive ? "text-white" : "text-white/70 group-hover:text-white"
                      )}
                    >
                      {item.title}
                    </motion.span>
                  )}
                  {!isOpen && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                      {item.title}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-white/10">
            <button
              onClick={signOut}
              className="flex items-center space-x-3 px-3 py-2.5 rounded-lg w-full hover:bg-white/10 transition-colors group"
            >
              <LogOut className="text-white/70 group-hover:text-white" size={20} />
              {isOpen && (
                <span className="text-sm font-medium text-white/70 group-hover:text-white">
                  Logout
                </span>
              )}
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;