import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, DollarSign, AlertCircle, CheckCircle } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Amenity, TimeSlot } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

interface AmenityBookingFormProps {
  amenity: Amenity;
  onClose: () => void;
}

export const AmenityBookingForm: React.FC<AmenityBookingFormProps> = ({ amenity, onClose }) => {
  const { addBooking, getAmenityAvailability, checkBookingConflicts } = useData();
  const { user } = useAuth();
  
  const [bookingType, setBookingType] = useState<'single' | 'recurring'>('single');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [recurringDays, setRecurringDays] = useState<string[]>([]);
  const [recurringEndDate, setRecurringEndDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [purpose, setPurpose] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [availability, setAvailability] = useState<any>(null);
  const [totalAmount, setTotalAmount] = useState(0);

  const weekDays = [
    { value: 'monday', label: 'Monday' },
    { value: 'tuesday', label: 'Tuesday' },
    { value: 'wednesday', label: 'Wednesday' },
    { value: 'thursday', label: 'Thursday' },
    { value: 'friday', label: 'Friday' },
    { value: 'saturday', label: 'Saturday' },
    { value: 'sunday', label: 'Sunday' }
  ];

  // Update availability when date changes
  useEffect(() => {
    if (selectedDate && amenity.amenityType === 'time_slot') {
      const avail = getAmenityAvailability(amenity.id, selectedDate);
      setAvailability(avail);
    }
  }, [selectedDate, amenity.id, amenity.amenityType, getAmenityAvailability]);

  // Calculate total amount
  useEffect(() => {
    let amount = 0;
    
    if (amenity.amenityType === 'time_slot') {
      const hours = selectedSlots.length * ((amenity.slotDuration || 60) / 60);
      amount = (amenity.hourlyRate || 0) * hours;
    } else if (amenity.amenityType === 'paid') {
      if (amenity.dailyRate) {
        amount = amenity.dailyRate;
      } else if (amenity.hourlyRate && startTime && endTime) {
        const start = new Date(`2000-01-01T${startTime}`);
        const end = new Date(`2000-01-01T${endTime}`);
        const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
        amount = amenity.hourlyRate * hours;
      }
    }
    
    // Apply recurring multiplier
    if (bookingType === 'recurring' && recurringDays.length > 0) {
      const weeksBetween = recurringEndDate && selectedDate ? 
        Math.ceil((new Date(recurringEndDate).getTime() - new Date(selectedDate).getTime()) / (7 * 24 * 60 * 60 * 1000)) : 1;
      amount *= recurringDays.length * weeksBetween;
    }
    
    setTotalAmount(amount);
  }, [selectedSlots, startTime, endTime, amenity, bookingType, recurringDays, recurringEndDate, selectedDate]);

  const handleSlotSelection = (slotTime: string) => {
    setSelectedSlots(prev => {
      if (prev.includes(slotTime)) {
        return prev.filter(slot => slot !== slotTime);
      } else {
        // Check booking limit
        const maxDuration = amenity.maxBookingDuration || 2;
        const slotDuration = (amenity.slotDuration || 60) / 60;
        const maxSlots = Math.floor(maxDuration / slotDuration);
        
        if (prev.length >= maxSlots) {
          toast.error(`Maximum ${maxDuration} hours booking allowed`);
          return prev;
        }
        return [...prev, slotTime].sort();
      }
    });
  };

  const generateTimeSlots = (): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    
    if (amenity.amenityType === 'time_slot') {
      if (bookingType === 'single') {
        selectedSlots.forEach(slotTime => {
          const slotDuration = amenity.slotDuration || 60;
          const [hours, minutes] = slotTime.split(':').map(Number);
          const endMinutes = minutes + slotDuration;
          const endHours = hours + Math.floor(endMinutes / 60);
          const endTime = `${endHours.toString().padStart(2, '0')}:${(endMinutes % 60).toString().padStart(2, '0')}`;
          
          slots.push({
            id: Date.now().toString() + slotTime,
            date: selectedDate,
            startTime: slotTime,
            endTime: endTime
          });
        });
      } else {
        // Recurring booking logic
        recurringDays.forEach(day => {
          selectedSlots.forEach(slotTime => {
            const slotDuration = amenity.slotDuration || 60;
            const [hours, minutes] = slotTime.split(':').map(Number);
            const endMinutes = minutes + slotDuration;
            const endHours = hours + Math.floor(endMinutes / 60);
            const endTime = `${endHours.toString().padStart(2, '0')}:${(endMinutes % 60).toString().padStart(2, '0')}`;
            
            slots.push({
              id: Date.now().toString() + day + slotTime,
              date: selectedDate,
              startTime: slotTime,
              endTime: endTime,
              isRecurring: true,
              recurringDays: [day],
              recurringEndDate: recurringEndDate
            });
          });
        });
      }
    }
    
    return slots;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate) {
      toast.error('Please select a date');
      return;
    }

    if (amenity.amenityType === 'time_slot' && selectedSlots.length === 0) {
      toast.error('Please select at least one time slot');
      return;
    }

    if (amenity.amenityType !== 'time_slot' && (!startTime || !endTime)) {
      toast.error('Please select start and end time');
      return;
    }

    if (amenity.capacity && guestCount > amenity.capacity) {
      toast.error(`Guest count cannot exceed capacity of ${amenity.capacity}`);
      return;
    }

    // Generate time slots for booking
    const timeSlots = generateTimeSlots();
    
    // Check for conflicts
    if (amenity.amenityType === 'time_slot' && checkBookingConflicts(amenity.id, timeSlots)) {
      toast.error('Selected time slots are not available');
      return;
    }

    const bookingData = {
      amenityId: amenity.id,
      bookedBy: user?.name || 'Unknown User',
      unitId: user?.role === 'tenant' ? '1' : '1', // Mock user unit
      ...(amenity.amenityType === 'time_slot' 
        ? { timeSlots } 
        : { 
            date: selectedDate,
            startTime,
            endTime
          }
      ),
      purpose,
      guestCount,
      specialRequests,
      totalAmount,
      status: amenity.requiresApproval ? 'pending' : 'confirmed',
      paymentStatus: 'pending',
      approvalStatus: amenity.requiresApproval ? 'pending' : 'approved',
      bookedAt: new Date().toISOString()
    };

    addBooking(bookingData);
    toast.success(
      amenity.requiresApproval 
        ? 'Booking request submitted for approval' 
        : 'Booking confirmed successfully'
    );
    onClose();
  };

  const minDate = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + (amenity.advanceBookingDays * 24 * 60 * 60 * 1000))
    .toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Book {amenity.name}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Booking Type Selection for time slot amenities */}
            {amenity.amenityType === 'time_slot' && (
              <div className="space-y-3">
                <Label>Booking Type</Label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      value="single"
                      checked={bookingType === 'single'}
                      onChange={(e) => setBookingType(e.target.value as 'single')}
                    />
                    <span>Single Day</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      value="recurring"
                      checked={bookingType === 'recurring'}
                      onChange={(e) => setBookingType(e.target.value as 'recurring')}
                    />
                    <span>Recurring</span>
                  </label>
                </div>
              </div>
            )}

            {/* Date Selection */}
            <div className="space-y-2">
              <Label htmlFor="date">
                {bookingType === 'recurring' ? 'Start Date' : 'Date'} *
              </Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={minDate}
                max={maxDate}
                required
              />
            </div>

            {/* Recurring Days Selection */}
            {bookingType === 'recurring' && (
              <>
                <div className="space-y-3">
                  <Label>Select Days of Week</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {weekDays.map(day => (
                      <div key={day.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={day.value}
                          checked={recurringDays.includes(day.value)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setRecurringDays(prev => [...prev, day.value]);
                            } else {
                              setRecurringDays(prev => prev.filter(d => d !== day.value));
                            }
                          }}
                        />
                        <Label htmlFor={day.value} className="text-sm">{day.label}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recurringEndDate">End Date *</Label>
                  <Input
                    id="recurringEndDate"
                    type="date"
                    value={recurringEndDate}
                    onChange={(e) => setRecurringEndDate(e.target.value)}
                    min={selectedDate}
                    required
                  />
                </div>
              </>
            )}

            {/* Time Selection */}
            {amenity.amenityType === 'time_slot' ? (
              // Time Slot Selection
              <div className="space-y-3">
                <Label>Available Time Slots</Label>
                {availability ? (
                  <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                    {availability.slots.map((slot: any) => {
                      const isMaintenanceSlot = availability.maintenanceSlots?.includes(slot.time);
                      const isAvailable = slot.available > 0 && !isMaintenanceSlot;
                      
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          onClick={() => isAvailable && handleSlotSelection(slot.time)}
                          disabled={!isAvailable}
                          className={`p-2 text-sm border rounded transition-colors ${
                            selectedSlots.includes(slot.time)
                              ? 'bg-primary text-primary-foreground border-primary'
                              : isAvailable
                              ? 'bg-background hover:bg-muted border-border'
                              : 'bg-muted text-muted-foreground border-muted cursor-not-allowed'
                          }`}
                        >
                          <div className="font-medium">{slot.time}</div>
                          <div className="text-xs">
                            {isMaintenanceSlot ? 'Maintenance' : `${slot.available}/${slot.total}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-muted-foreground">Select a date to view available slots</p>
                )}
              </div>
            ) : (
              // Full event booking time selection
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startTime">Start Time *</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    min={amenity.operatingHours.open}
                    max={amenity.operatingHours.close}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time *</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    min={startTime || amenity.operatingHours.open}
                    max={amenity.operatingHours.close}
                    required
                  />
                </div>
              </div>
            )}

            {/* Guest Count */}
            {amenity.capacity && (
              <div className="space-y-2">
                <Label htmlFor="guestCount">Number of Guests</Label>
                <Input
                  id="guestCount"
                  type="number"
                  value={guestCount}
                  onChange={(e) => setGuestCount(parseInt(e.target.value) || 1)}
                  min="1"
                  max={amenity.capacity}
                />
                <p className="text-xs text-muted-foreground">
                  Maximum capacity: {amenity.capacity} guests
                </p>
              </div>
            )}

            {/* Purpose */}
            <div className="space-y-2">
              <Label htmlFor="purpose">Purpose (Optional)</Label>
              <Input
                id="purpose"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="Birthday party, meeting, workout, etc."
              />
            </div>

            {/* Special Requests */}
            <div className="space-y-2">
              <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
              <Textarea
                id="specialRequests"
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Any special requirements or requests..."
                rows={3}
              />
            </div>

            {/* Cost Summary */}
            {totalAmount > 0 && (
              <Card className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4" />
                      <span className="font-medium">Total Amount</span>
                    </div>
                    <span className="text-lg font-bold">₹{totalAmount.toLocaleString()}</span>
                  </div>
                  {amenity.amenityType === 'time_slot' && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {selectedSlots.length} slot(s) × {((amenity.slotDuration || 60) / 60)} hour(s)
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Rules and Conditions */}
            {amenity.rules && amenity.rules.length > 0 && (
              <Card className="border-amber-200 bg-amber-50 dark:bg-amber-900/20">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
                        Please review the rules:
                      </p>
                      <ul className="text-xs text-amber-700 dark:text-amber-300 mt-2 space-y-1">
                        {amenity.rules.map((rule, index) => (
                          <li key={index} className="flex items-start space-x-1">
                            <span>•</span>
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Approval Notice */}
            {amenity.requiresApproval && (
              <div className="flex items-center space-x-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  This booking requires admin approval. You will be notified once approved.
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={
                  !selectedDate || 
                  (amenity.amenityType === 'time_slot' && selectedSlots.length === 0) ||
                  (amenity.amenityType !== 'time_slot' && (!startTime || !endTime))
                }
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                {amenity.requiresApproval ? 'Request Booking' : 'Confirm Booking'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};