'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Settings,
  Users,
  Calendar,
  BarChart3,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  Code,
  Sparkles,
  ChevronRight,
} from 'lucide-react';

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, current: true },
    { name: 'Projects', href: '/dashboard/projects', icon: FolderKanban, current: false },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3, current: false },
    { name: 'Calendar', href: '/dashboard/calendar', icon: Calendar, current: false },
    { name: 'Team', href: '/dashboard/team', icon: Users, current: false },
    { name: 'Documents', href: '/dashboard/documents', icon: FileText, current: false },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings, current: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-amber-50/30">
      {/* Sidebar - Desktop */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className={`fixed top-0 left-0 z-40 h-screen transition-all duration-500 ${
          isSidebarOpen ? 'w-72' : 'w-20'
        } hidden lg:block`}
      >
        <div className="relative h-full bg-white/80 backdrop-blur-xl border-r border-gray-100 shadow-2xl shadow-gray-200/20">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between h-20 px-6 border-b border-gray-100">
            <Link href="/dashboard" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-rose-400 rounded-xl flex items-center justify-center shadow-lg shadow-amber-200/50">
                <Code className="w-5 h-5 text-white" />
              </div>
              {isSidebarOpen && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xl font-bold bg-gradient-to-r from-amber-700 to-rose-700 bg-clip-text text-transparent"
                >
                  Sync2Pixel
                </motion.span>
              )}
            </Link>
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <ChevronRight
                className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                  !isSidebarOpen && 'rotate-180'
                }`}
              />
            </button>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center ${
                  isSidebarOpen ? 'px-4' : 'px-3 justify-center'
                } py-3 rounded-xl transition-all duration-300 group ${
                  item.current
                    ? 'bg-gradient-to-r from-amber-50 to-rose-50 text-amber-700 border border-amber-200/50'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon
                  className={`w-5 h-5 ${
                    item.current ? 'text-amber-500' : 'text-gray-400 group-hover:text-gray-600'
                  } ${!isSidebarOpen && 'mx-auto'}`}
                />
                {isSidebarOpen && (
                  <span className="ml-3 font-medium whitespace-nowrap">{item.name}</span>
                )}
              </Link>
            ))}
          </nav>

          {/* User Profile */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
            <div className={`flex items-center ${!isSidebarOpen && 'justify-center'}`}>
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center text-white font-semibold">
                  {session?.user?.name?.charAt(0) || 'S'}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
              </div>
              {isSidebarOpen && (
                <div className="ml-3 flex-1">
                  <p className="text-sm font-semibold text-gray-900">
                    {session?.user?.name || 'Sarah Sync'}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {session?.user?.email || 'sarah@sync2pixel.com'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isMobileMenuOpen ? 0 : -300 }}
        className="fixed top-0 left-0 z-50 h-screen w-72 bg-white/95 backdrop-blur-xl border-r border-gray-100 shadow-2xl lg:hidden"
      >
        {/* Same sidebar content as desktop but with close button */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-gray-100">
          <Link href="/dashboard" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-rose-400 rounded-xl flex items-center justify-center shadow-lg">
              <Code className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-amber-700 to-rose-700 bg-clip-text text-transparent">
              Sync2Pixel
            </span>
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center px-4 py-3 rounded-xl transition-all duration-300 ${
                item.current
                  ? 'bg-gradient-to-r from-amber-50 to-rose-50 text-amber-700 border border-amber-200/50'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className={`w-5 h-5 ${item.current ? 'text-amber-500' : 'text-gray-400'}`} />
              <span className="ml-3 font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>
      </motion.aside>

      {/* Main Content */}
      <div
        className={`transition-all duration-500 ${
          isSidebarOpen ? 'lg:ml-72' : 'lg:ml-20'
        }`}
      >
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm">
          <div className="flex items-center justify-between h-20 px-6 lg:px-8">
            {/* Left side */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors lg:hidden"
              >
                <Menu className="w-6 h-6 text-gray-600" />
              </button>
              
              {/* Search Bar */}
              <div className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gray-50 rounded-xl border border-gray-200 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20 transition-all">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent border-none focus:outline-none text-sm w-64"
                />
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative p-2 hover:bg-gray-100 rounded-xl transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
              </button>

              {/* User Menu */}
              <div className="flex items-center space-x-3">
                <div className="hidden md:block text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    {session?.user?.name || 'Sarah Sync'}
                  </p>
                  <p className="text-xs text-gray-500">Pro Plan</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center text-white font-semibold">
                  {session?.user?.name?.charAt(0) || 'S'}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}