import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, Edit, Trash2, CheckCircle, XCircle, Eye, MapPin, Users, Trophy, Calendar, Shield, Phone, Mail } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { approveClubRequest, rejectClubRequest, setPendingClubRequests, setClubs } from '@/store/slices/clubSlice';
import gsap from 'gsap';

const Clubs = () => {
  const navigate = useNavigate();
  const { role, hasPermission } = useAuth();
  const dispatch = useDispatch();
  const { clubs, pendingClubRequests } = useSelector((state) => state.club);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedClub, setSelectedClub] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    adminName: '',
    adminEmail: '',
    adminPhone: '',
    address: '',
    city: '',
    established: '',
    homeGround: '',
  });

  // Mock data
  const mockClubs = [
    {
      id: 'club-1',
      name: 'Thunder Hawks CC',
      adminName: 'John Smith',
      adminEmail: 'john@thunderhawks.com',
      adminPhone: '+1234567890',
      address: '123 Cricket Lane',
      city: 'New York',
      established: '2020',
      homeGround: 'Thunder Stadium',
      players: 32,
      matches: 24,
      wins: 18,
      status: 'active',
      logo: '⚡',
    },
    {
      id: 'club-2',
      name: 'Lightning Bolts',
      adminName: 'Mike Johnson',
      adminEmail: 'mike@lightningbolts.com',
      adminPhone: '+1234567891',
      address: '456 Sports Avenue',
      city: 'Los Angeles',
      established: '2019',
      homeGround: 'Bolt Arena',
      players: 28,
      matches: 20,
      wins: 15,
      status: 'active',
      logo: '⚡',
    },
    {
      id: 'club-3',
      name: 'Storm Riders',
      adminName: 'David Wilson',
      adminEmail: 'david@stormriders.com',
      adminPhone: '+1234567892',
      address: '789 Stadium Road',
      city: 'Chicago',
      established: '2021',
      homeGround: 'Storm Field',
      players: 25,
      matches: 18,
      wins: 12,
      status: 'pending',
      logo: '🌪️',
    },
    {
      id: 'club-4',
      name: 'Fire Eagles',
      adminName: 'Chris Brown',
      adminEmail: 'chris@fireeagles.com',
      adminPhone: '+1234567893',
      address: '321 Eagle Street',
      city: 'Houston',
      established: '2018',
      homeGround: 'Eagle Nest',
      players: 30,
      matches: 28,
      wins: 20,
      status: 'active',
      logo: '🦅',
    },
  ];

  useEffect(() => {
    // Load initial data
    const pending = mockClubs.filter(c => c.status === 'pending');
    dispatch(setPendingClubRequests(pending));
    dispatch(setClubs({ clubs: mockClubs, total: mockClubs.length }));

    // GSAP animations
    gsap.from('.club-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    });
  }, [dispatch]);

  const handleApproveClub = (clubId) => {
    dispatch(approveClubRequest(clubId));
    toast.success('Club approved successfully!');
  };

  const handleRejectClub = (clubId) => {
    dispatch(rejectClubRequest(clubId));
    toast.error('Club request rejected!');
  };

  const handleAddClub = () => {
    toast.success('Club added successfully!');
    setIsAddModalOpen(false);
    setFormData({
      name: '',
      adminName: '',
      adminEmail: '',
      adminPhone: '',
      address: '',
      city: '',
      established: '',
      homeGround: '',
    });
  };

  const handleEditClub = (club) => {
    setSelectedClub(club);
    setFormData({
      name: club.name,
      adminName: club.adminName,
      adminEmail: club.adminEmail,
      adminPhone: club.adminPhone,
      address: club.address,
      city: club.city,
      established: club.established,
      homeGround: club.homeGround,
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    toast.success('Club updated successfully!');
    setIsEditModalOpen(false);
  };

  const handleDeleteClub = (clubId) => {
    if (window.confirm('Are you sure you want to delete this club?')) {
      toast.success('Club deleted successfully!');
    }
  };

  const handleViewClub = (club) => {
    navigate(`/clubs/${club.id}`);
  };

  const filteredClubs = mockClubs.filter(club => {
    return club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           club.city.toLowerCase().includes(searchTerm.toLowerCase());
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
          <h1 className="text-3xl font-bold text-gray-900">Clubs Management</h1>
          <p className="text-gray-600 mt-1">Manage cricket clubs and their details</p>
        </div>
        {role === 'superadmin' && (
          <Button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Club
          </Button>
        )}
      </motion.div>

      {/* Pending Club Requests */}
      {role === 'superadmin' && pendingClubRequests.length > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-800">Pending Club Registrations</CardTitle>
            <CardDescription>Club requests waiting for approval</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingClubRequests.map((club) => (
                <motion.div
                  key={club.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{club.logo}</div>
                    <div>
                      <p className="font-medium">{club.name}</p>
                      <p className="text-sm text-gray-600">Admin: {club.adminName} • {club.city}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-green-600 border-green-600 hover:bg-green-50"
                      onClick={() => handleApproveClub(club.id)}
                    >
                      <CheckCircle className="mr-1 h-4 w-4" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 border-red-600 hover:bg-red-50"
                      onClick={() => handleRejectClub(club.id)}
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

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <Input
          placeholder="Search clubs by name or city..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Clubs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClubs.map((club, index) => (
          <motion.div
            key={club.id}
            className="club-card"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{club.logo}</div>
                    <div>
                      <CardTitle className="text-lg">{club.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        {club.city}
                      </CardDescription>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    club.status === 'active' ? 'bg-green-100 text-green-800' : 
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {club.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-gray-50 rounded-lg p-2">
                    <Users className="h-4 w-4 mx-auto text-gray-600 mb-1" />
                    <p className="text-sm font-semibold">{club.players}</p>
                    <p className="text-xs text-gray-500">Players</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2">
                    <Trophy className="h-4 w-4 mx-auto text-gray-600 mb-1" />
                    <p className="text-sm font-semibold">{club.wins}</p>
                    <p className="text-xs text-gray-500">Wins</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2">
                    <Calendar className="h-4 w-4 mx-auto text-gray-600 mb-1" />
                    <p className="text-sm font-semibold">{club.matches}</p>
                    <p className="text-xs text-gray-500">Matches</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">Admin:</span>
                    <span className="font-medium">{club.adminName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">Home:</span>
                    <span className="font-medium">{club.homeGround}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleViewClub(club)}
                  >
                    <Eye className="mr-1 h-4 w-4" />
                    View
                  </Button>
                  {role === 'superadmin' && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleEditClub(club)}
                      >
                        <Edit className="mr-1 h-4 w-4" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDeleteClub(club.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Add Club Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Club</DialogTitle>
            <DialogDescription>Enter club details to register a new cricket club</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Club Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Thunder Hawks CC"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="established">Established Year</Label>
                <Input
                  id="established"
                  type="number"
                  value={formData.established}
                  onChange={(e) => setFormData({ ...formData, established: e.target.value })}
                  placeholder="2020"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="adminName">Admin Name</Label>
                <Input
                  id="adminName"
                  value={formData.adminName}
                  onChange={(e) => setFormData({ ...formData, adminName: e.target.value })}
                  placeholder="John Smith"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="adminEmail">Admin Email</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  value={formData.adminEmail}
                  onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                  placeholder="admin@club.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="adminPhone">Admin Phone</Label>
                <Input
                  id="adminPhone"
                  value={formData.adminPhone}
                  onChange={(e) => setFormData({ ...formData, adminPhone: e.target.value })}
                  placeholder="+1234567890"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="New York"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="123 Cricket Lane"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="homeGround">Home Ground</Label>
              <Input
                id="homeGround"
                value={formData.homeGround}
                onChange={(e) => setFormData({ ...formData, homeGround: e.target.value })}
                placeholder="Thunder Stadium"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button onClick={handleAddClub}>Add Club</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Club Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Club</DialogTitle>
            <DialogDescription>Update club information</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Club Name</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-established">Established Year</Label>
                <Input
                  id="edit-established"
                  type="number"
                  value={formData.established}
                  onChange={(e) => setFormData({ ...formData, established: e.target.value })}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-adminName">Admin Name</Label>
                <Input
                  id="edit-adminName"
                  value={formData.adminName}
                  onChange={(e) => setFormData({ ...formData, adminName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-adminEmail">Admin Email</Label>
                <Input
                  id="edit-adminEmail"
                  type="email"
                  value={formData.adminEmail}
                  onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-adminPhone">Admin Phone</Label>
                <Input
                  id="edit-adminPhone"
                  value={formData.adminPhone}
                  onChange={(e) => setFormData({ ...formData, adminPhone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-city">City</Label>
                <Input
                  id="edit-city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-address">Address</Label>
              <Input
                id="edit-address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-homeGround">Home Ground</Label>
              <Input
                id="edit-homeGround"
                value={formData.homeGround}
                onChange={(e) => setFormData({ ...formData, homeGround: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Clubs;