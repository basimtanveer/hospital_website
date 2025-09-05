import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Edit, Trash2, Eye, Trophy, Target, TrendingUp, Award, Filter, Download, User } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Players = () => {
  const navigate = useNavigate();
  const { role, user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClub, setFilterClub] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'batsman',
    jerseyNumber: '',
    club: '',
  });

  // Mock data
  const players = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@example.com',
      phone: '+1234567890',
      role: 'All-rounder',
      jerseyNumber: '7',
      club: 'Thunder Hawks',
      matches: 24,
      runs: 856,
      wickets: 15,
      average: 35.67,
      strikeRate: 125.5,
      bestScore: '87*',
      status: 'active',
    },
    {
      id: 2,
      name: 'Mike Johnson',
      email: 'mike.j@example.com',
      phone: '+1234567891',
      role: 'Batsman',
      jerseyNumber: '10',
      club: 'Lightning Bolts',
      matches: 20,
      runs: 720,
      wickets: 0,
      average: 42.35,
      strikeRate: 118.2,
      bestScore: '102',
      status: 'active',
    },
    {
      id: 3,
      name: 'David Wilson',
      email: 'david.w@example.com',
      phone: '+1234567892',
      role: 'Bowler',
      jerseyNumber: '11',
      club: 'Thunder Hawks',
      matches: 22,
      runs: 125,
      wickets: 38,
      average: 8.33,
      economyRate: 4.2,
      bestBowling: '5/23',
      status: 'active',
    },
    {
      id: 4,
      name: 'Chris Brown',
      email: 'chris.b@example.com',
      phone: '+1234567893',
      role: 'Wicket Keeper',
      jerseyNumber: '1',
      club: 'Fire Eagles',
      matches: 18,
      runs: 450,
      catches: 22,
      stumpings: 8,
      average: 28.12,
      strikeRate: 98.5,
      bestScore: '65',
      status: 'active',
    },
  ];

  const topBatsmen = [
    { name: 'Mike Johnson', runs: 720, average: 42.35, club: 'Lightning Bolts' },
    { name: 'John Smith', runs: 856, average: 35.67, club: 'Thunder Hawks' },
    { name: 'Chris Brown', runs: 450, average: 28.12, club: 'Fire Eagles' },
  ];

  const topBowlers = [
    { name: 'David Wilson', wickets: 38, economy: 4.2, club: 'Thunder Hawks' },
    { name: 'John Smith', wickets: 15, economy: 5.1, club: 'Thunder Hawks' },
    { name: 'Tom Davis', wickets: 12, economy: 4.8, club: 'Storm Riders' },
  ];

  const handleAddPlayer = () => {
    toast.success('Player added successfully!');
    setIsAddModalOpen(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'batsman',
      jerseyNumber: '',
      club: '',
    });
  };

  const handleEditPlayer = (player) => {
    setSelectedPlayer(player);
    setFormData({
      name: player.name,
      email: player.email,
      phone: player.phone,
      role: player.role,
      jerseyNumber: player.jerseyNumber,
      club: player.club,
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    toast.success('Player updated successfully!');
    setIsEditModalOpen(false);
  };

  const handleDeletePlayer = (playerId) => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      toast.success('Player deleted successfully!');
    }
  };

  const handleViewStats = (player) => {
    navigate(`/players/${player.id}/stats`);
  };

  const filteredPlayers = players.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         player.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterClub === 'all' || player.club === filterClub;
    
    // For players role, only show their club players
    if (role === 'player') {
      return matchesSearch && player.club === 'Thunder Hawks'; // Assuming player belongs to Thunder Hawks
    }
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Players Management</h1>
          <p className="text-gray-600 mt-1">
            {role === 'player' ? 'View your club players and statistics' : 'Manage players and their performance'}
          </p>
        </div>
        {role !== 'player' && (
          <Button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Player
          </Button>
        )}
      </motion.div>

      {/* Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-orange-500" />
              Top Batsmen
            </CardTitle>
            <CardDescription>Leading run scorers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topBatsmen.map((batsman, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                      index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-600'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{batsman.name}</p>
                      <p className="text-sm text-gray-600">{batsman.club}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{batsman.runs}</p>
                    <p className="text-sm text-gray-600">Avg: {batsman.average}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-purple-500" />
              Top Bowlers
            </CardTitle>
            <CardDescription>Leading wicket takers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topBowlers.map((bowler, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                      index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-600'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{bowler.name}</p>
                      <p className="text-sm text-gray-600">{bowler.club}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{bowler.wickets}</p>
                    <p className="text-sm text-gray-600">Econ: {bowler.economy}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Players Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Players</CardTitle>
          <CardDescription>Complete list of registered players</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                placeholder="Search players..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            {role !== 'player' && (
              <Select value={filterClub} onValueChange={setFilterClub}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter by club" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Clubs</SelectItem>
                  <SelectItem value="Thunder Hawks">Thunder Hawks</SelectItem>
                  <SelectItem value="Lightning Bolts">Lightning Bolts</SelectItem>
                  <SelectItem value="Storm Riders">Storm Riders</SelectItem>
                  <SelectItem value="Fire Eagles">Fire Eagles</SelectItem>
                </SelectContent>
              </Select>
            )}
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Player</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Club</TableHead>
                  <TableHead className="text-center">Matches</TableHead>
                  <TableHead className="text-center">Runs</TableHead>
                  <TableHead className="text-center">Wickets</TableHead>
                  <TableHead className="text-center">Average</TableHead>
                  <TableHead>Best</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPlayers.map((player, index) => (
                  <motion.tr
                    key={player.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <TableCell>
                      <div>
                        <p className="font-medium">{player.name}</p>
                        <p className="text-sm text-gray-500">#{player.jerseyNumber}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        player.role === 'All-rounder' ? 'bg-purple-100 text-purple-800' :
                        player.role === 'Batsman' ? 'bg-blue-100 text-blue-800' :
                        player.role === 'Bowler' ? 'bg-green-100 text-green-800' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {player.role}
                      </span>
                    </TableCell>
                    <TableCell>{player.club}</TableCell>
                    <TableCell className="text-center">{player.matches}</TableCell>
                    <TableCell className="text-center font-medium">{player.runs}</TableCell>
                    <TableCell className="text-center font-medium">{player.wickets || '-'}</TableCell>
                    <TableCell className="text-center">{player.average}</TableCell>
                    <TableCell>{player.bestScore || player.bestBowling || '-'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleViewStats(player)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {role !== 'player' && (
                          <>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEditPlayer(player)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleDeletePlayer(player.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add Player Modal */}
      {role !== 'player' && (
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Player</DialogTitle>
              <DialogDescription>Register a new player to the club</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Player Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Smith"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jerseyNumber">Jersey Number</Label>
                  <Input
                    id="jerseyNumber"
                    value={formData.jerseyNumber}
                    onChange={(e) => setFormData({ ...formData, jerseyNumber: e.target.value })}
                    placeholder="7"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="player@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1234567890"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="role">Playing Role</Label>
                  <Select
                    value={formData.role}
                    onValueChange={(value) => setFormData({ ...formData, role: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="batsman">Batsman</SelectItem>
                      <SelectItem value="bowler">Bowler</SelectItem>
                      <SelectItem value="all-rounder">All-rounder</SelectItem>
                      <SelectItem value="wicket-keeper">Wicket Keeper</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="club">Club</Label>
                  <Select
                    value={formData.club}
                    onValueChange={(value) => setFormData({ ...formData, club: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select club" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Thunder Hawks">Thunder Hawks</SelectItem>
                      <SelectItem value="Lightning Bolts">Lightning Bolts</SelectItem>
                      <SelectItem value="Storm Riders">Storm Riders</SelectItem>
                      <SelectItem value="Fire Eagles">Fire Eagles</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
              <Button onClick={handleAddPlayer}>Add Player</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Player Modal */}
      {role !== 'player' && (
        <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Player</DialogTitle>
              <DialogDescription>Update player information</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Player Name</Label>
                  <Input
                    id="edit-name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-jerseyNumber">Jersey Number</Label>
                  <Input
                    id="edit-jerseyNumber"
                    value={formData.jerseyNumber}
                    onChange={(e) => setFormData({ ...formData, jerseyNumber: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-email">Email</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-phone">Phone</Label>
                  <Input
                    id="edit-phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-role">Playing Role</Label>
                  <Select
                    value={formData.role}
                    onValueChange={(value) => setFormData({ ...formData, role: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Batsman">Batsman</SelectItem>
                      <SelectItem value="Bowler">Bowler</SelectItem>
                      <SelectItem value="All-rounder">All-rounder</SelectItem>
                      <SelectItem value="Wicket Keeper">Wicket Keeper</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-club">Club</Label>
                  <Select
                    value={formData.club}
                    onValueChange={(value) => setFormData({ ...formData, club: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Thunder Hawks">Thunder Hawks</SelectItem>
                      <SelectItem value="Lightning Bolts">Lightning Bolts</SelectItem>
                      <SelectItem value="Storm Riders">Storm Riders</SelectItem>
                      <SelectItem value="Fire Eagles">Fire Eagles</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
              <Button onClick={handleSaveEdit}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Players;