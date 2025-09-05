import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Trophy, Target, TrendingUp, Award, Calendar, Users, Activity } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PlayerStats = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock player data
  const player = {
    id: id,
    name: 'John Smith',
    role: 'All-rounder',
    jerseyNumber: '7',
    club: 'Thunder Hawks',
    joinDate: '2022-01-15',
    totalMatches: 24,
    totalRuns: 856,
    totalWickets: 15,
    battingAverage: 35.67,
    bowlingAverage: 28.4,
    strikeRate: 125.5,
    economyRate: 5.2,
    bestScore: '87*',
    bestBowling: '3/28',
    catches: 12,
    runOuts: 3,
    fifties: 6,
    centuries: 0,
  };

  // Performance data for charts
  const matchPerformance = [
    { match: 'Match 1', runs: 45, wickets: 1 },
    { match: 'Match 2', runs: 67, wickets: 0 },
    { match: 'Match 3', runs: 23, wickets: 2 },
    { match: 'Match 4', runs: 87, wickets: 1 },
    { match: 'Match 5', runs: 34, wickets: 3 },
    { match: 'Match 6', runs: 56, wickets: 0 },
  ];

  const seasonStats = [
    { season: '2022', runs: 420, wickets: 8, average: 35.0 },
    { season: '2023', runs: 680, wickets: 12, average: 37.8 },
    { season: '2024', runs: 856, wickets: 15, average: 35.67 },
  ];

  const skillsData = [
    { skill: 'Batting', value: 85 },
    { skill: 'Bowling', value: 70 },
    { skill: 'Fielding', value: 75 },
    { skill: 'Fitness', value: 90 },
    { skill: 'Leadership', value: 80 },
    { skill: 'Experience', value: 75 },
  ];

  const statsCards = [
    { title: 'Total Matches', value: player.totalMatches, icon: Calendar, color: 'from-purple-500 to-purple-600' },
    { title: 'Total Runs', value: player.totalRuns, icon: Trophy, color: 'from-blue-500 to-blue-600' },
    { title: 'Total Wickets', value: player.totalWickets, icon: Target, color: 'from-green-500 to-green-600' },
    { title: 'Batting Average', value: player.battingAverage, icon: TrendingUp, color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/players')}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Players
          </Button>
        </div>
      </motion.div>

      {/* Player Profile Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold">
                  #{player.jerseyNumber}
                </div>
                <div>
                  <CardTitle className="text-3xl">{player.name}</CardTitle>
                  <CardDescription className="text-white/80 text-lg">{player.role} • {player.club}</CardDescription>
                  <p className="text-sm text-white/60 mt-1">Member since {new Date(player.joinDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-white/80">Best Performance</p>
                <p className="text-2xl font-bold">{player.bestScore}</p>
                <p className="text-lg">{player.bestBowling}</p>
              </div>
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color}`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Match Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Match Performance</CardTitle>
            <CardDescription>Runs and wickets in last 6 matches</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={matchPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="match" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="runs" fill="#8b5cf6" />
                <Bar dataKey="wickets" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Season Progression */}
        <Card>
          <CardHeader>
            <CardTitle>Season Progression</CardTitle>
            <CardDescription>Performance over seasons</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={seasonStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="season" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="runs" stroke="#8b5cf6" strokeWidth={2} />
                <Line type="monotone" dataKey="wickets" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="average" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Skills Radar */}
        <Card>
          <CardHeader>
            <CardTitle>Player Skills Analysis</CardTitle>
            <CardDescription>Overall skill assessment</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={skillsData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="skill" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Skills" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Detailed Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Detailed Statistics</CardTitle>
            <CardDescription>Complete performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Strike Rate</p>
                  <p className="text-xl font-bold">{player.strikeRate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Economy Rate</p>
                  <p className="text-xl font-bold">{player.economyRate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Bowling Average</p>
                  <p className="text-xl font-bold">{player.bowlingAverage}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Catches</p>
                  <p className="text-xl font-bold">{player.catches}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Fifties</p>
                  <p className="text-xl font-bold">{player.fifties}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Centuries</p>
                  <p className="text-xl font-bold">{player.centuries}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Run Outs</p>
                  <p className="text-xl font-bold">{player.runOuts}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Best Score</p>
                  <p className="text-xl font-bold">{player.bestScore}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Matches */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Matches</CardTitle>
          <CardDescription>Performance in recent games</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: '2024-03-10', opponent: 'Fire Eagles', runs: 87, wickets: 1, result: 'Won' },
              { date: '2024-03-05', opponent: 'Lightning Bolts', runs: 34, wickets: 3, result: 'Won' },
              { date: '2024-02-28', opponent: 'Storm Riders', runs: 56, wickets: 0, result: 'Lost' },
              { date: '2024-02-20', opponent: 'Wind Warriors', runs: 23, wickets: 2, result: 'Won' },
            ].map((match, index) => (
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
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Runs</p>
                    <p className="font-bold text-lg">{match.runs}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Wickets</p>
                    <p className="font-bold text-lg">{match.wickets}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    match.result === 'Won' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {match.result}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlayerStats;