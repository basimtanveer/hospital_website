import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, MapPin, Trophy, Users, Plus, Edit, Trash2, Eye, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

const Matches = () => {
  const { role, user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [formData, setFormData] = useState({
    homeTeam: '',
    awayTeam: '',
    date: '',
    time: '',
    venue: '',
    type: 'friendly',
  });

  // Mock data
  const upcomingMatches = [
    {
      id: 1,
      homeTeam: 'Thunder Hawks',
      awayTeam: 'Lightning Bolts',
      date: '2024-04-15',
      time: '14:00',
      venue: 'Thunder Stadium',
      type: 'League',
      status: 'confirmed',
    },
    {
      id: 2,
      homeTeam: 'Storm Riders',
      awayTeam: 'Fire Eagles',
      date: '2024-04-18',
      time: '10:00',
      venue: 'Storm Field',
      type: 'Friendly',
      status: 'confirmed',
    },
    {
      id: 3,
      homeTeam: 'Thunder Hawks',
      awayTeam: 'Storm Riders',
      date: '2024-04-22',
      time: '15:00',
      venue: 'Thunder Stadium',
      type: 'Tournament',
      status: 'pending',
    },
  ];

  const pastMatches = [
    {
      id: 4,
      homeTeam: 'Thunder Hawks',
      awayTeam: 'Fire Eagles',
      date: '2024-03-10',
      time: '14:00',
      venue: 'Thunder Stadium',
      type: 'League',
      status: 'completed',
      result: 'Thunder Hawks won by 5 wickets',
      homeScore: '185/5',
      awayScore: '184/10',
    },
    {
      id: 5,
      homeTeam: 'Lightning Bolts',
      awayTeam: 'Storm Riders',
      date: '2024-03-05',
      time: '10:00',
      venue: 'Bolt Arena',
      type: 'Friendly',
      status: 'completed',
      result: 'Lightning Bolts won by 3 runs',
      homeScore: '220/8',
      awayScore: '217/10',
    },
  ];

  const matchRequests = [
    {
      id: 6,
      requestFrom: 'Wind Warriors',
      requestTo: 'Thunder Hawks',
      date: '2024-04-25',
      time: '14:00',
      venue: 'Wind Field',
      type: 'Friendly',
      status: 'pending',
      message: 'Would like to schedule a friendly match',
    },
  ];

  const handleScheduleMatch = () => {
    toast.success('Match scheduled successfully!');
    setIsAddModalOpen(false);
    setFormData({
      homeTeam: '',
      awayTeam: '',
      date: '',
      time: '',
      venue: '',
      type: 'friendly',
    });
  };

  const handleSendRequest = () => {
    toast.success('Match request sent successfully!');
    setIsRequestModalOpen(false);
  };

  const handleAcceptRequest = (matchId) => {
    toast.success('Match request accepted!');
  };

  const handleRejectRequest = (matchId) => {
    toast.error('Match request rejected!');
  };

  const handleCancelMatch = (matchId) => {
    if (window.confirm('Are you sure you want to cancel this match?')) {
      toast.success('Match cancelled successfully!');
    }
  };

  const MatchCard = ({ match, isPast = false }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="h-full"
    >
      <Card className="h-full hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-lg">
                {match.homeTeam} vs {match.awayTeam}
              </CardTitle>
              <CardDescription className="mt-1">{match.type} Match</CardDescription>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              match.status === 'confirmed' ? 'bg-green-100 text-green-800' :
              match.status === 'pending' ? 'bg-orange-100 text-orange-800' :
              match.status === 'completed' ? 'bg-blue-100 text-blue-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {match.status}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {isPast && match.result && (
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-3 rounded-lg">
              <p className="font-semibold text-sm text-purple-800">{match.result}</p>
              <div className="flex justify-between mt-2 text-sm">
                <span>{match.homeTeam}: {match.homeScore}</span>
                <span>{match.awayTeam}: {match.awayScore}</span>
              </div>
            </div>
          )}
          
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span>{format(new Date(match.date), 'PPP')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gray-400" />
              <span>{match.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gray-400" />
              <span>{match.venue}</span>
            </div>
          </div>

          {!isPast && (
            <div className="flex gap-2 pt-2">
              <Button size="sm" variant="outline" className="flex-1">
                <Eye className="mr-1 h-4 w-4" />
                View Details
              </Button>
              {role !== 'player' && match.status === 'pending' && (
                <Button
                  size="sm"
                  variant="outline"
                  className="text-red-600 hover:text-red-700"
                  onClick={() => handleCancelMatch(match.id)}
                >
                  <XCircle className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Match Management</h1>
          <p className="text-gray-600 mt-1">Schedule and manage cricket matches</p>
        </div>
        {role !== 'player' && (
          <div className="flex gap-2">
            <Button 
              variant="outline"
              onClick={() => setIsRequestModalOpen(true)}
            >
              <Users className="mr-2 h-4 w-4" />
              Request Match
            </Button>
            <Button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
            >
              <Plus className="mr-2 h-4 w-4" />
              Schedule Match
            </Button>
          </div>
        )}
      </motion.div>

      {/* Match Requests */}
      {role !== 'player' && matchRequests.length > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-800 flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Match Requests
            </CardTitle>
            <CardDescription>Pending match requests from other clubs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {matchRequests.map((request) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm"
                >
                  <div>
                    <p className="font-medium">{request.requestFrom} wants to play</p>
                    <p className="text-sm text-gray-600">
                      {format(new Date(request.date), 'PPP')} at {request.time} • {request.venue}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">{request.message}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-green-600 border-green-600 hover:bg-green-50"
                      onClick={() => handleAcceptRequest(request.id)}
                    >
                      <CheckCircle className="mr-1 h-4 w-4" />
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 border-red-600 hover:bg-red-50"
                      onClick={() => handleRejectRequest(request.id)}
                    >
                      <XCircle className="mr-1 h-4 w-4" />
                      Reject
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Matches Tabs */}
      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="upcoming">Upcoming Matches</TabsTrigger>
          <TabsTrigger value="past">Past Matches</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingMatches.map((match, index) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <MatchCard match={match} />
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastMatches.map((match, index) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <MatchCard match={match} isPast />
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Schedule Match Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Schedule New Match</DialogTitle>
            <DialogDescription>Set up a new cricket match</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="homeTeam">Home Team</Label>
                <Select
                  value={formData.homeTeam}
                  onValueChange={(value) => setFormData({ ...formData, homeTeam: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select home team" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Thunder Hawks">Thunder Hawks</SelectItem>
                    <SelectItem value="Lightning Bolts">Lightning Bolts</SelectItem>
                    <SelectItem value="Storm Riders">Storm Riders</SelectItem>
                    <SelectItem value="Fire Eagles">Fire Eagles</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="awayTeam">Away Team</Label>
                <Select
                  value={formData.awayTeam}
                  onValueChange={(value) => setFormData({ ...formData, awayTeam: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select away team" />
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

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Match Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Match Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="venue">Venue</Label>
                <Input
                  id="venue"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  placeholder="Thunder Stadium"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Match Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="friendly">Friendly</SelectItem>
                    <SelectItem value="league">League</SelectItem>
                    <SelectItem value="tournament">Tournament</SelectItem>
                    <SelectItem value="practice">Practice</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button onClick={handleScheduleMatch}>Schedule Match</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Request Match Modal */}
      <Dialog open={isRequestModalOpen} onOpenChange={setIsRequestModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Match</DialogTitle>
            <DialogDescription>Send a match request to another club</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="requestTo">Request To</Label>
              <Select>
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
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="requestDate">Preferred Date</Label>
                <Input id="requestDate" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="requestTime">Preferred Time</Label>
                <Input id="requestTime" type="time" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <textarea
                id="message"
                className="w-full p-2 border rounded-md"
                rows="3"
                placeholder="Add a message to your request..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsRequestModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSendRequest}>Send Request</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Matches;