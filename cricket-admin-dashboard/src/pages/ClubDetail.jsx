import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, Users, Trophy, Calendar, MapPin, Phone, Mail, Globe, Award } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ClubDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock club data
  const club = {
    id: id,
    name: 'Thunder Hawks CC',
    logo: '⚡',
    established: '2020',
    adminName: 'John Smith',
    adminEmail: 'john@thunderhawks.com',
    adminPhone: '+1234567890',
    address: '123 Cricket Lane, New York, NY 10001',
    homeGround: 'Thunder Stadium',
    website: 'www.thunderhawks.com',
    totalPlayers: 32,
    totalMatches: 24,
    wins: 18,
    losses: 4,
    draws: 2,
    winRate: 75,
    championships: 3,
    status: 'active',
  };

  // Players list
  const players = [
    { name: 'John Smith', role: 'All-rounder', matches: 24, runs: 856, wickets: 15 },
    { name: 'David Wilson', role: 'Bowler', matches: 22, runs: 125, wickets: 38 },
    { name: 'Mike Johnson', role: 'Batsman', matches: 20, runs: 720, wickets: 0 },
    { name: 'Chris Brown', role: 'Wicket Keeper', matches: 18, runs: 450, wickets: 0 },
  ];

  // Recent matches
  const recentMatches = [
    { date: '2024-03-10', opponent: 'Fire Eagles', result: 'Won', score: '185/5 - 184/10' },
    { date: '2024-03-05', opponent: 'Lightning Bolts', result: 'Lost', score: '217/10 - 220/8' },
    { date: '2024-02-28', opponent: 'Storm Riders', result: 'Won', score: '156/3 - 155/10' },
  ];

  // Chart data
  const performanceData = [
    { month: 'Jan', wins: 3, losses: 1 },
    { month: 'Feb', wins: 4, losses: 0 },
    { month: 'Mar', wins: 5, losses: 1 },
    { month: 'Apr', wins: 3, losses: 2 },
    { month: 'May', wins: 2, losses: 0 },
    { month: 'Jun', wins: 1, losses: 0 },
  ];

  const playerDistribution = [
    { name: 'Batsmen', value: 12, color: '#8b5cf6' },
    { name: 'Bowlers', value: 10, color: '#3b82f6' },
    { name: 'All-rounders', value: 6, color: '#10b981' },
    { name: 'Wicket Keepers', value: 4, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/clubs')}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Clubs
        </Button>
      </motion.div>

      {/* Club Profile Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="text-6xl">{club.logo}</div>
                <div>
                  <CardTitle className="text-3xl">{club.name}</CardTitle>
                  <CardDescription className="text-white/80 text-lg">Established {club.established}</CardDescription>
                  <div className="flex items-center gap-4 mt-2 text-white/70">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {club.homeGround}
                    </span>
                    <span className="flex items-center gap-1">
                      <Globe className="h-4 w-4" />
                      {club.website}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-white/80">
                  <Award className="h-5 w-5" />
                  <span>{club.championships} Championships</span>
                </div>
                <p className="text-3xl font-bold mt-2">{club.winRate}%</p>
                <p className="text-sm text-white/70">Win Rate</p>
              </div>
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Players</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{club.totalPlayers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Matches</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{club.totalMatches}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wins</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{club.wins}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Losses</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{club.losses}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Trend</CardTitle>
            <CardDescription>Monthly wins and losses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="wins" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="losses" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Player Distribution</CardTitle>
            <CardDescription>Players by role</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={playerDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {playerDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Club Info and Players */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Club Information */}
        <Card>
          <CardHeader>
            <CardTitle>Club Information</CardTitle>
            <CardDescription>Contact and administrative details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Administrator</p>
              <p className="font-medium">{club.adminName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {club.adminEmail}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium flex items-center gap-2">
                <Phone className="h-4 w-4" />
                {club.adminPhone}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {club.address}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Home Ground</p>
              <p className="font-medium">{club.homeGround}</p>
            </div>
          </CardContent>
        </Card>

        {/* Top Players */}
        <Card>
          <CardHeader>
            <CardTitle>Top Players</CardTitle>
            <CardDescription>Leading performers of the club</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {players.map((player, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <p className="font-medium">{player.name}</p>
                    <p className="text-sm text-gray-600">{player.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">
                      <span className="font-medium">{player.runs}</span> runs
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">{player.wickets}</span> wickets
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Matches */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Matches</CardTitle>
          <CardDescription>Latest match results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentMatches.map((match, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div>
                  <p className="font-medium">vs {match.opponent}</p>
                  <p className="text-sm text-gray-600">{match.date}</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    match.result === 'Won' ? 'bg-green-100 text-green-800' : 
                    match.result === 'Lost' ? 'bg-red-100 text-red-800' : 
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {match.result}
                  </span>
                  <p className="text-sm text-gray-600 mt-1">{match.score}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClubDetail;