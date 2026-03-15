'use client';

import { motion } from 'framer-motion';
import {
  TrendingUp,
  Users,
  FolderKanban,
  Clock,
  ArrowUpRight,
  MoreHorizontal,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Code,
  Palette,
  Zap,
  Sparkles,
} from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    {
      title: 'Active Projects',
      value: '12',
      change: '+2',
      trend: 'up',
      icon: FolderKanban,
      color: 'from-amber-400 to-rose-400',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600',
    },
    {
      title: 'Team Members',
      value: '8',
      change: '0',
      trend: 'neutral',
      icon: Users,
      color: 'from-sky-400 to-indigo-400',
      bgColor: 'bg-sky-50',
      textColor: 'text-sky-600',
    },
    {
      title: 'Completed Tasks',
      value: '156',
      change: '+23',
      trend: 'up',
      icon: CheckCircle2,
      color: 'from-emerald-400 to-teal-400',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    {
      title: 'Hours Saved',
      value: '48',
      change: '+12',
      trend: 'up',
      icon: Clock,
      color: 'from-purple-400 to-pink-400',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
  ];

  const projects = [
    {
      name: 'E-Commerce Platform',
      status: 'In Progress',
      progress: 75,
      deadline: 'Mar 15',
      team: ['A', 'B', 'C'],
      color: 'from-amber-400 to-rose-400',
    },
    {
      name: 'Mobile App Redesign',
      status: 'Review',
      progress: 90,
      deadline: 'Mar 10',
      team: ['A', 'D', 'E'],
      color: 'from-sky-400 to-indigo-400',
    },
    {
      name: 'Dashboard Analytics',
      status: 'Planning',
      progress: 30,
      deadline: 'Mar 25',
      team: ['B', 'C', 'F'],
      color: 'from-emerald-400 to-teal-400',
    },
    {
      name: 'API Integration',
      status: 'In Progress',
      progress: 60,
      deadline: 'Mar 18',
      team: ['A', 'D', 'G'],
      color: 'from-purple-400 to-pink-400',
    },
  ];

  const recentActivity = [
    {
      user: 'Alex Chen',
      action: 'completed task',
      target: 'User Authentication',
      time: '5 minutes ago',
      avatar: 'A',
      color: 'from-amber-400 to-rose-400',
    },
    {
      user: 'Sarah Kim',
      action: 'commented on',
      target: 'Dashboard Design',
      time: '1 hour ago',
      avatar: 'S',
      color: 'from-sky-400 to-indigo-400',
    },
    {
      user: 'Mike Johnson',
      action: 'pushed to',
      target: 'API Branch',
      time: '3 hours ago',
      avatar: 'M',
      color: 'from-emerald-400 to-teal-400',
    },
    {
      user: 'Lisa Wang',
      action: 'created',
      target: 'New Project',
      time: '5 hours ago',
      avatar: 'L',
      color: 'from-purple-400 to-pink-400',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, Sarah! <span className="inline-block animate-wave">👋</span>
          </h1>
          <p className="text-gray-500">
            Here's what's happening with your projects today.
          </p>
        </div>
        <div className="hidden md:flex items-center space-x-3">
          <span className="px-4 py-2 bg-amber-50 text-amber-700 rounded-xl text-sm font-medium border border-amber-200/50">
            <Sparkles className="w-4 h-4 inline mr-2" />
            Pro Plan Active
          </span>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.1 }}
            whileHover={{ y: -4 }}
            className="bg-white/90 backdrop-blur-xl rounded-2xl border border-gray-100 p-6 shadow-lg shadow-gray-200/20 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
              </div>
              <span className={`flex items-center space-x-1 text-sm ${
                stat.trend === 'up' ? 'text-emerald-600' : 'text-gray-500'
              }`}>
                <ArrowUpRight className={`w-4 h-4 ${
                  stat.trend === 'up' ? 'rotate-0' : 'rotate-90'
                }`} />
                <span>{stat.change}</span>
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-500">{stat.title}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Projects Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Active Projects</h2>
            <button className="text-sm text-amber-600 hover:text-amber-700 font-medium flex items-center">
              View all
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="space-y-4">
            {projects.map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                className="bg-white/90 backdrop-blur-xl rounded-xl border border-gray-100 p-5 shadow-lg shadow-gray-200/20 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${project.color} rounded-lg flex items-center justify-center`}>
                      <FolderKanban className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{project.name}</h3>
                      <p className="text-xs text-gray-500">Deadline: {project.deadline}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'In Progress' ? 'bg-amber-50 text-amber-700' :
                    project.status === 'Review' ? 'bg-sky-50 text-sky-700' :
                    'bg-purple-50 text-purple-700'
                  }`}>
                    {project.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-gray-900">{project.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                      className={`h-full bg-gradient-to-r ${project.color}`}
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center -space-x-2">
                    {project.team.map((member, i) => (
                      <div
                        key={i}
                        className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-700"
                      >
                        {member}
                      </div>
                    ))}
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {/* Quick Actions */}
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-gray-100 p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-amber-50 to-rose-50 rounded-xl text-left hover:from-amber-100 hover:to-rose-100 transition-all duration-300 group">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-rose-400 rounded-lg flex items-center justify-center">
                  <FolderKanban className="w-4 h-4 text-white" />
                </div>
                <span className="flex-1 font-medium text-gray-700">New Project</span>
                <ArrowUpRight className="w-4 h-4 text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              
              <button className="w-full flex items-center space-x-3 px-4 py-3 bg-gray-50 rounded-xl text-left hover:bg-gray-100 transition-all duration-300 group">
                <div className="w-8 h-8 bg-gradient-to-br from-sky-400 to-indigo-400 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <span className="flex-1 font-medium text-gray-700">Invite Team</span>
                <ArrowUpRight className="w-4 h-4 text-sky-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              
              <button className="w-full flex items-center space-x-3 px-4 py-3 bg-gray-50 rounded-xl text-left hover:bg-gray-100 transition-all duration-300 group">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-white" />
                </div>
                <span className="flex-1 font-medium text-gray-700">Schedule</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-gray-100 p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${activity.color} flex items-center justify-center text-white text-xs font-semibold`}>
                    {activity.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold text-gray-900">{activity.user}</span>{' '}
                      <span className="text-gray-600">{activity.action}</span>{' '}
                      <span className="font-medium text-gray-900">{activity.target}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Productivity Tip */}
          <div className="bg-gradient-to-br from-amber-400 to-rose-400 rounded-2xl p-6 shadow-xl">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">Pro Tip</h3>
                <p className="text-white/90 text-sm">
                  Use keyboard shortcuts to speed up your workflow. Press{' '}
                  <kbd className="px-2 py-1 bg-white/20 rounded text-xs">⌘K</kbd> to search.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}