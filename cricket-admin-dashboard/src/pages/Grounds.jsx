import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, Edit, Trash2, MapPin, Calendar, Clock, Users, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Grounds = () => {
  const { role } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedGround, setSelectedGround] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    capacity: '',
    facilities: '',
    pricePerHour: '',
    availability: 'available',
  });

  // Mock grounds data
  const grounds = [
    {
      id: 1,
      name: 'Thunder Stadium',
      location: 'New York, NY',
      capacity: 15000,
      facilities: ['Floodlights', 'Pavilion', 'Parking', 'Canteen'],
      pricePerHour: 500,
      availability: 'available',
      nextAvailable: '2024-04-15 14:00',
      image: '🏟️',
      bookings: [
        { date: '2024-04-15', time: '14:00-18:00', bookedBy: 'Thunder Hawks' },
        { date: '2024-04-18', time: '10:00-14:00', bookedBy: 'Lightning Bolts' },
      ],
    },
    {
      id: 2,
      name: 'Bolt Arena',
      location: 'Los Angeles, CA',
      capacity: 12000,
      facilities: ['Floodlights', 'Pavilion', 'Parking'],
      pricePerHour: 400,
      availability: 'available',
      nextAvailable: '2024-04-16 10:00',
      image: '🏟️',
      bookings: [
        { date: '2024-04-16', time: '10:00-14:00', bookedBy: 'Fire Eagles' },
      ],
    },
    {
      id: 3,
      name: 'Storm Field',
      location: 'Chicago, IL',
      capacity: 8000,
      facilities: ['Pavilion', 'Parking', 'Canteen'],
      pricePerHour: 300,
      availability: 'booked',
      nextAvailable: '2024-04-20 14:00',
      image: '🏟️',
      bookings: [
        { date: '2024-04-14', time: '10:00-18:00', bookedBy: 'Storm Riders' },
      ],
    },
    {
      id: 4,
      name: 'Eagle Nest',
      location: 'Houston, TX',
      capacity: 10000,
      facilities: ['Floodlights', 'Pavilion', 'Parking', 'Canteen', 'Practice Nets'],
      pricePerHour: 450,
      availability: 'available',
      nextAvailable: '2024-04-15 10:00',
      image: '🏟️',
      bookings: [],
    },
  ];

  const handleAddGround = () => {
    toast.success('Ground added successfully!');
    setIsAddModalOpen(false);
    setFormData({
      name: '',
      location: '',
      capacity: '',
      facilities: '',
      pricePerHour: '',
      availability: 'available',
    });
  };

  const handleBookGround = () => {
    toast.success('Booking request sent successfully!');
    setIsBookingModalOpen(false);
  };

  const handleDeleteGround = (groundId) => {
    if (window.confirm('Are you sure you want to delete this ground?')) {
      toast.success('Ground deleted successfully!');
    }
  };

  const filteredGrounds = grounds.filter(ground =>
    ground.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ground.location.toLowerCase().includes(searchTerm.toLowerCase())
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
          <h1 className="text-3xl font-bold text-gray-900">Grounds Management</h1>
          <p className="text-gray-600 mt-1">View and manage cricket grounds</p>
        </div>
        {role === 'superadmin' && (
          <Button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Ground
          </Button>
        )}
      </motion.div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <Input
          placeholder="Search grounds by name or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Grounds Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGrounds.map((ground, index) => (
          <motion.div
            key={ground.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{ground.image}</div>
                    <div>
                      <CardTitle className="text-lg">{ground.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        {ground.location}
                      </CardDescription>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    ground.availability === 'available' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {ground.availability}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Capacity</p>
                    <p className="font-medium flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {ground.capacity.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Price/Hour</p>
                    <p className="font-medium">${ground.pricePerHour}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2">Facilities</p>
                  <div className="flex flex-wrap gap-1">
                    {ground.facilities.map((facility, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                      >
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>

                {ground.nextAvailable && (
                  <div className="pt-2 border-t">
                    <p className="text-sm text-gray-500">Next Available</p>
                    <p className="text-sm font-medium flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {ground.nextAvailable}
                    </p>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  {role !== 'player' && (
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => {
                        setSelectedGround(ground);
                        setIsBookingModalOpen(true);
                      }}
                    >
                      Book Ground
                    </Button>
                  )}
                  {role === 'superadmin' && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDeleteGround(ground.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>

                {ground.bookings.length > 0 && (
                  <div className="pt-2 border-t">
                    <p className="text-sm font-medium mb-2">Upcoming Bookings</p>
                    <div className="space-y-1">
                      {ground.bookings.slice(0, 2).map((booking, idx) => (
                        <div key={idx} className="text-xs bg-gray-50 p-2 rounded">
                          <p className="font-medium">{booking.bookedBy}</p>
                          <p className="text-gray-600">
                            {booking.date} • {booking.time}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Add Ground Modal */}
      {role === 'superadmin' && (
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Ground</DialogTitle>
              <DialogDescription>Register a new cricket ground</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Ground Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Thunder Stadium"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="New York, NY"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="capacity">Capacity</Label>
                  <Input
                    id="capacity"
                    type="number"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                    placeholder="15000"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pricePerHour">Price per Hour ($)</Label>
                  <Input
                    id="pricePerHour"
                    type="number"
                    value={formData.pricePerHour}
                    onChange={(e) => setFormData({ ...formData, pricePerHour: e.target.value })}
                    placeholder="500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="facilities">Facilities (comma-separated)</Label>
                <Input
                  id="facilities"
                  value={formData.facilities}
                  onChange={(e) => setFormData({ ...formData, facilities: e.target.value })}
                  placeholder="Floodlights, Pavilion, Parking, Canteen"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="availability">Initial Availability</Label>
                <Select
                  value={formData.availability}
                  onValueChange={(value) => setFormData({ ...formData, availability: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="booked">Booked</SelectItem>
                    <SelectItem value="maintenance">Under Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
              <Button onClick={handleAddGround}>Add Ground</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Booking Modal */}
      <Dialog open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Book Ground</DialogTitle>
            <DialogDescription>
              Request booking for {selectedGround?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="bookingDate">Date</Label>
                <Input id="bookingDate" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bookingTime">Time Slot</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning (6:00 - 12:00)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (12:00 - 18:00)</SelectItem>
                    <SelectItem value="evening">Evening (18:00 - 22:00)</SelectItem>
                    <SelectItem value="fullday">Full Day</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="purpose">Purpose</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select purpose" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="match">Match</SelectItem>
                  <SelectItem value="practice">Practice Session</SelectItem>
                  <SelectItem value="tournament">Tournament</SelectItem>
                  <SelectItem value="event">Special Event</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <textarea
                id="notes"
                className="w-full p-2 border rounded-md"
                rows="3"
                placeholder="Any special requirements..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsBookingModalOpen(false)}>Cancel</Button>
            <Button onClick={handleBookGround}>Send Booking Request</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Grounds;