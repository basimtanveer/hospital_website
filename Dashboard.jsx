import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Users, Shield, Trophy, Calendar, TrendingUp, Activity, Target, Award } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import gsap from 'gsap';

const Dashboard = () => {
  const { user, role } = useAuth();

  useEffect(() => {
    gsap.from('.stat-card', {
      y: 50,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    });

    gsap.from('.chart-card', {
      scale: 0.95,
      duration: 1,
      stagger: 0.2,
      delay: 0.3,
      ease: 'power3.out',
    });
  }, []);

  const monthlyMatchesData = [
    { month: 'Jan', matches: 12, wins: 8 },
    { month: 'Feb', matches: 15, wins: 10 },
    { month: 'Mar', matches: 18, wins: 14 },
    { month: 'Apr', matches: 22, wins: 16 },
    { month: 'May', matches: 20, wins: 15 },
    { month: 'Jun', matches: 25, wins: 18 },
  ];

  const playerPerformanceData = [
    { name: 'John Smith', runs: 450, wickets: 12 },
    { name: 'Mike Johnson', runs: 380, wickets: 8 },
    { name: 'David Wilson', runs: 520, wickets: 5 },
    { name: 'Chris Brown', runs: 290, wickets: 15 },
    { name: 'Tom Davis', runs: 410, wickets: 10 },
  ];

  const clubDistributionData = [
    { name: 'Thunder Hawks', value: 35, color: '#8b5cf6' },
    { name: 'Lightning Bolts', value: 25, color: '#3b82f6' },
    { name: 'Storm Riders', value: 20, color: '#10b981' },
    { name: 'Fire Eagles', value: 20, color: '#f59e0b' },
  ];

  const revenueData = [
    { month: 'Jan', revenue: 4500 },
    { month: 'Feb', revenue: 5200 },
    { month: 'Mar', revenue: 4800 },
    { month: 'Apr', revenue: 6100 },
    { month: 'May', revenue: 5900 },
    { month: 'Jun', revenue: 7200 },
  ];

  const stats = {
    superadmin: [
      { title: 'Total Users', value: '1,234', icon: Users, change: '+12%', color: 'from-purple-500 to-purple-600' },
      { title: 'Total Clubs', value: '48', icon: Shield, change: '+8%', color: 'from-blue-500 to-blue-600' },
      { title: 'Total Matches', value: '156', icon: Trophy, change: '+23%', color: 'from-green-500 to-green-600' },
      { title: 'Pending Approvals', value: '7', icon: Calendar, change: '-5%', color: 'from-orange-500 to-orange-600' },
    ],
    admin: [
      { title: 'Club Players', value: '32', icon: Users, change: '+5%', color: 'from-purple-500 to-purple-600' },
      { title: 'Matches Played', value: '24', icon: Trophy, change: '+15%', color: 'from-blue-500 to-blue-600' },
      { title: 'Win Rate', value: '68%', icon: Target, change: '+3%', color: 'from-green-500 to-green-600' },
      { title: 'Upcoming Matches', value: '5', icon: Calendar, change: '0%', color: 'from-orange-500 to-orange-600' },
    ],
    player: [
      { title: 'Matches Played', value: '18', icon: Trophy, change: '+2', color: 'from-purple-500 to-purple-600' },
      { title: 'Total Runs', value: '342', icon: Activity, change: '+45', color: 'from-blue-500 to-blue-600' },
      { title: 'Wickets Taken', value: '8', icon: Target, change: '+1', color: 'from-green-500 to-green-600' },
      { title: 'Best Score', value: '87*', icon: Award, change: 'New', color: 'from-orange-500 to-orange-600' },
    ],
  };

  const currentStats = stats[role] || stats.player;

  return (
    <div className="space-y-6 p-4 lg:p-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white shadow-xl"
      >
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-purple-100">Here's what's happening in your cricket world today.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {currentStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="stat-card h-full min-h-[120px] hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-3 pt-4 px-4">
                <CardTitle className="text-sm font-medium text-gray-600 flex-1">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color} flex-shrink-0 ml-2`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent className="pt-0 px-4 pb-4">
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <p className={`text-xs ${stat.change.startsWith('+') ? 'text-green-600' : stat.change.startsWith('-') ? 'text-red-600' : 'text-blue-600'}`}>
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Matches Trend */}
        <Card className="chart-card h-full">
          <CardHeader>
            <CardTitle>Matches Trend</CardTitle>
            <CardDescription>Monthly matches and wins</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={300} minHeight={300}>
              <AreaChart data={monthlyMatchesData}>
                <defs>
                  <linearGradient id="colorMatches" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={1}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorWins" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="matches" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorMatches)" />
                <Area type="monotone" dataKey="wins" stroke="#10b981" fillOpacity={1} fill="url(#colorWins)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Player Performance */}
        <Card className="chart-card h-full">
          <CardHeader>
            <CardTitle>Top Players</CardTitle>
            <CardDescription>Runs and wickets performance</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={300} minHeight={300}>
              <BarChart data={playerPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="runs" fill="#8b5cf6" />
                <Bar dataKey="wickets" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Club Distribution */}
        {role === 'superadmin' && (
          <Card className="chart-card h-full">
            <CardHeader>
              <CardTitle>Club Distribution</CardTitle>
              <CardDescription>Players across clubs</CardDescription>
            </CardHeader>
            <CardContent className="pb-4">
              <ResponsiveContainer width="100%" height={300} minHeight={300}>
                <PieChart>
                  <Pie
                    data={clubDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {clubDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Revenue Chart */}
        {(role === 'superadmin' || role === 'admin') && (
          <Card className="chart-card h-full">
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>Monthly revenue trends</CardDescription>
            </CardHeader>
            <CardContent className="pb-4">
              <ResponsiveContainer width="100%" height={300} minHeight={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `$${value}`} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#8b5cf6" 
                    strokeWidth={3}
                    dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest updates from your cricket network</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { title: 'New player registered', desc: 'John Doe joined Thunder Hawks', time: '2 hours ago', color: 'bg-green-100 text-green-800' },
              { title: 'Match scheduled', desc: 'Thunder Hawks vs Lightning Bolts on Sunday', time: '5 hours ago', color: 'bg-blue-100 text-blue-800' },
              { title: 'Club approval pending', desc: 'Storm Riders awaiting approval', time: '1 day ago', color: 'bg-orange-100 text-orange-800' },
              { title: 'Match completed', desc: 'Fire Eagles won by 5 wickets', time: '2 days ago', color: 'bg-purple-100 text-purple-800' },
            ].map((activity, index) => (
              <motion.div
                key={index}
                initial={{ x: -20 }}
                animate={{ x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-medium">{activity.title}</p>
                  <p className="text-sm text-gray-600">{activity.desc}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${activity.color}`}>
                  {activity.time}
                </span>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;