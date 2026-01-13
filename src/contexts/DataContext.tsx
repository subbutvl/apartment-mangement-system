import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
  Unit, 
  Resident, 
  MaintenanceBill, 
  Complaint, 
  Notice, 
  Visitor, 
  Amenity, 
  AmenityBooking, 
  Vendor, 
  Document, 
  DashboardStats,
  ServiceProvider,
  ServiceCategory,
  ServiceRequest,
  WorkOrder,
  ServiceCommunication,
  TenantHistory,
  UtilityBill,
  Vehicle,
  DomesticStaff,
  MaintenanceTransaction,
  Announcement,
  Advertisement,
  ForumPost,
  ServiceType,
  AmenitySubscription,
  TimeSlot,
  AmenityAvailability
} from '@/types';

interface DataContextType {
  // Units & Residents
  units: Unit[];
  residents: Resident[];
  bills: MaintenanceBill[];
  complaints: Complaint[];
  notices: Notice[];
  visitors: Visitor[];
  amenities: Amenity[];
  bookings: AmenityBooking[];
  vendors: Vendor[];
  documents: Document[];
  dashboardStats: DashboardStats;
  
  // Service Management
  serviceProviders: ServiceProvider[];
  serviceCategories: ServiceCategory[];
  serviceRequests: ServiceRequest[];
  workOrders: WorkOrder[];
  
  // New features
  announcements: Announcement[];
  advertisements: Advertisement[];
  forumPosts: ForumPost[];
  serviceTypes: ServiceType[];
  amenitySubscriptions: AmenitySubscription[];
  maintenanceTransactions: MaintenanceTransaction[];

  // Actions
  addComplaint: (complaint: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateComplaint: (id: string, updates: Partial<Complaint>) => void;
  addNotice: (notice: Omit<Notice, 'id'>) => void;
  addVisitor: (visitor: Omit<Visitor, 'id'>) => void;
  updateVisitor: (id: string, updates: Partial<Visitor>) => void;
  deleteVisitor: (id: string) => void;
  checkOutVisitor: (id: string) => void;
  addBooking: (booking: Omit<AmenityBooking, 'id'>) => void;
  updateBooking: (id: string, updates: Partial<AmenityBooking>) => void;
  cancelBooking: (id: string, reason: string) => void;
  addUnit: (unit: Omit<Unit, 'id' | 'tenantHistory' | 'utilityBills' | 'vehicles' | 'domesticStaff' | 'maintenanceHistory'>) => void;
  updateUnit: (id: string, updates: Partial<Unit>) => void;
  addUtilityBill: (bill: Omit<UtilityBill, 'id'>) => void;
  updateUtilityBill: (id: string, updates: Partial<UtilityBill>) => void;
  addTenantHistory: (unitId: string, tenant: Omit<TenantHistory, 'id'>) => void;
  
  // Vehicle Management
  addVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;
  updateVehicle: (id: string, updates: Partial<Vehicle>) => void;
  deleteVehicle: (id: string) => void;
  
  // Domestic Staff Management
  addDomesticStaff: (staff: Omit<DomesticStaff, 'id'>) => void;
  updateDomesticStaff: (id: string, updates: Partial<DomesticStaff>) => void;
  deleteDomesticStaff: (id: string) => void;
  
  // Service Management Actions
  addServiceProvider: (provider: Omit<ServiceProvider, 'id' | 'joinedDate' | 'rating' | 'totalReviews'>) => void;
  updateServiceProvider: (id: string, updates: Partial<ServiceProvider>) => void;
  deleteServiceProvider: (id: string) => void;
  addServiceRequest: (request: Omit<ServiceRequest, 'id' | 'createdAt' | 'updatedAt' | 'communications'>) => void;
  updateServiceRequest: (id: string, updates: Partial<ServiceRequest>) => void;
  addServiceCommunication: (requestId: string, communication: Omit<ServiceCommunication, 'id' | 'timestamp'>) => void;
  addWorkOrder: (workOrder: Omit<WorkOrder, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateWorkOrder: (id: string, updates: Partial<WorkOrder>) => void;
  
  // Financial Management
  addMaintenanceTransaction: (transaction: Omit<MaintenanceTransaction, 'id'>) => void;
  updateMaintenanceTransaction: (id: string, updates: Partial<MaintenanceTransaction>) => void;
  
  // Communication
  addAnnouncement: (announcement: Omit<Announcement, 'id'>) => void;
  updateAnnouncement: (id: string, updates: Partial<Announcement>) => void;
  deleteAnnouncement: (id: string) => void;
  
  // Community
  addAdvertisement: (ad: Omit<Advertisement, 'id' | 'postedAt' | 'views'>) => void;
  updateAdvertisement: (id: string, updates: Partial<Advertisement>) => void;
  deleteAdvertisement: (id: string) => void;
  
  addForumPost: (post: Omit<ForumPost, 'id' | 'postedAt' | 'replies' | 'views' | 'likes'>) => void;
  updateForumPost: (id: string, updates: Partial<ForumPost>) => void;
  deleteForumPost: (id: string) => void;

  // Amenity functions
  addAmenity: (amenity: Omit<Amenity, 'id'>) => void;
  updateAmenity: (id: string, updates: Partial<Amenity>) => void;
  deleteAmenity: (id: string) => void;
  getAmenityAvailability: (amenityId: string, date: string) => AmenityAvailability | null;
  checkBookingConflicts: (amenityId: string, timeSlots: TimeSlot[]) => boolean;

  // Vendor Management
  addVendor: (vendor: Omit<Vendor, 'id' | 'rating' | 'totalReviews' | 'joinedDate'>) => void;
  updateVendor: (id: string, updates: Partial<Vendor>) => void;
  deleteVendor: (id: string) => void;

  // Document Management
  addDocument: (document: Omit<Document, 'id'>) => void;
  updateDocument: (id: string, updates: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

// Enhanced mock visitors data
const mockVisitors: Visitor[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    phone: '+91-9876543220',
    purpose: 'Delivery',
    visitingUnit: 'A-101',
    entryTime: '2024-01-20T14:30:00Z',
    exitTime: '2024-01-20T14:45:00Z',
    approvedBy: 'John Doe',
    isPreApproved: false,
    escortRequired: false,
    vehicleNumber: 'KA-01-CD-5678',
    passType: 'single',
    passNumber: 'V789012',
    verifiedBy: 'Security Guard',
    idProof: 'aadhar'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    phone: '+91-9876543221',
    purpose: 'Guest Visit',
    visitingUnit: 'A-102',
    entryTime: '2024-01-20T18:00:00Z',
    approvedBy: 'Jane Smith',
    isPreApproved: true,
    escortRequired: false,
    passType: 'daily',
    passNumber: 'V789013',
    passValidFrom: '2024-01-20T00:00:00Z',
    passValidTo: '2024-01-20T23:59:59Z',
    verifiedBy: 'Security Guard'
  },
  {
    id: '3',
    name: 'Technician Kumar',
    phone: '+91-9876543222',
    purpose: 'Internet Service',
    visitingUnit: 'A-101',
    entryTime: '2024-01-20T10:00:00Z',
    exitTime: '2024-01-20T12:30:00Z',
    approvedBy: 'John Doe',
    isPreApproved: false,
    escortRequired: true,
    vehicleNumber: 'KA-02-EF-9012',
    passType: 'single',
    passNumber: 'V789014',
    verifiedBy: 'Security Guard',
    items: 'Technical equipment and tools'
  },
  {
    id: '4',
    name: 'Delivery Executive',
    phone: '+91-9876543223',
    purpose: 'Food Delivery',
    visitingUnit: 'A-103',
    entryTime: '2024-01-20T19:15:00Z',
    exitTime: '2024-01-20T19:25:00Z',
    approvedBy: 'Mike Johnson',
    isPreApproved: false,
    escortRequired: false,
    vehicleNumber: 'KA-03-GH-3456',
    passType: 'single',
    passNumber: 'V789015',
    verifiedBy: 'Security Guard'
  },
  {
    id: '5',
    name: 'House Maid',
    phone: '+91-9876543224',
    purpose: 'Cleaning Service',
    visitingUnit: 'A-101',
    entryTime: '2024-01-20T08:00:00Z',
    approvedBy: 'John Doe',
    isPreApproved: true,
    escortRequired: false,
    passType: 'weekly',
    passNumber: 'V789016',
    passValidFrom: '2024-01-20T00:00:00Z',
    passValidTo: '2024-01-27T23:59:59Z',
    verifiedBy: 'Security Guard'
  }
];

// Enhanced mock vendors data
const mockVendors: Vendor[] = [
  {
    id: '1',
    name: 'Quick Fix Electricians',
    category: 'Electrical',
    phone: '+91-9876543230',
    email: 'quickfix@example.com',
    services: ['Electrical repairs', 'Wiring', 'Appliance installation'],
    rating: 4.5,
    totalReviews: 28,
    isVerified: true,
    isActive: true,
    joinedDate: '2023-01-15',
    address: '123 Service Street, Bangalore',
    gstin: '29ABCDE1234F1Z5',
    contractStartDate: '2023-01-01',
    contractEndDate: '2024-12-31',
    monthlyRate: 15000,
    description: 'Professional electrical services for residential complexes',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    workingHours: '9:00 AM - 6:00 PM',
    emergencyContact: '+91-9876543231'
  },
  {
    id: '2',
    name: 'CleanPro Services',
    category: 'Cleaning',
    phone: '+91-9876543232',
    email: 'info@cleanpro.com',
    services: ['Deep cleaning', 'Regular maintenance', 'Pest control'],
    rating: 4.2,
    totalReviews: 45,
    isVerified: true,
    isActive: true,
    joinedDate: '2023-03-20',
    address: '456 Clean Avenue, Bangalore',
    gstin: '29FGHIJ5678K2L6',
    contractStartDate: '2023-04-01',
    contractEndDate: '2024-03-31',
    monthlyRate: 25000,
    description: 'Comprehensive cleaning and maintenance services',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    workingHours: '8:00 AM - 5:00 PM'
  }
];

// Enhanced mock documents data
const mockDocuments: Document[] = [
  {
    id: '1',
    title: 'Society Bylaws',
    category: 'Legal Documents',
    fileName: 'society-bylaws.pdf',
    fileUrl: '/documents/society-bylaws.pdf',
    uploadedBy: 'Society Admin',
    uploadedAt: '2024-01-01T00:00:00Z',
    accessLevel: 'all',
    tags: ['bylaws', 'rules', 'regulations'],
    description: 'Official society bylaws and regulations for all residents',
    fileType: 'pdf',
    version: '2.1',
    isActive: true,
    downloadCount: 156
  },
  {
    id: '2',
    title: 'Monthly Financial Report - January 2024',
    category: 'Financial Reports',
    fileName: 'financial-report-jan-2024.pdf',
    fileUrl: '/documents/financial-report-jan-2024.pdf',
    uploadedBy: 'Finance Manager',
    uploadedAt: '2024-02-01T00:00:00Z',
    accessLevel: 'owners',
    tags: ['financial', 'monthly', 'report'],
    description: 'Detailed financial report for January 2024',
    fileType: 'pdf',
    version: '1.0',
    isActive: true,
    downloadCount: 89
  },
  {
    id: '3',
    title: 'Emergency Contact List',
    category: 'Safety Protocols',
    fileName: 'emergency-contacts.pdf',
    fileUrl: '/documents/emergency-contacts.pdf',
    uploadedBy: 'Security Manager',
    uploadedAt: '2024-01-15T00:00:00Z',
    accessLevel: 'all',
    tags: ['emergency', 'contacts', 'safety'],
    description: 'Important emergency contact numbers and procedures',
    fileType: 'pdf',
    version: '1.2',
    isActive: true,
    downloadCount: 234
  }
];

// Existing mock data continues...
const mockUnits: Unit[] = [
  { 
    id: '1', 
    number: 'A-101', 
    block: 'A', 
    floor: 1, 
    type: '2BHK', 
    sqft: 1200, 
    ownerId: '1',
    ownerName: 'John Doe',
    ownerPhone: '+91-9876543210',
    ownerEmail: 'john@example.com',
    tenantId: undefined,
    tenantName: undefined,
    isRented: false,
    isOccupied: true, 
    monthlyMaintenance: 3500,
    parkingCount: 1,
    balconyCount: 2,
    bathroomCount: 2,
    facingDirection: 'North',
    furnishingStatus: 'semi-furnished',
    registrationDate: '2023-01-01',
    tenantHistory: [
      {
        id: '1',
        tenantId: 'tenant1',
        tenantName: 'Mike Johnson',
        tenantEmail: 'mike@example.com',
        tenantPhone: '+91-9876543220',
        startDate: '2022-01-01',
        endDate: '2023-12-31',
        monthlyRent: 25000,
        securityDeposit: 50000,
        contractType: 'rental',
        isActive: false,
        reasonForLeaving: 'Job relocation',
        depositRefunded: true,
        depositRefundAmount: 45000
      }
    ],
    utilityBills: [
      {
        id: '1',
        unitId: '1',
        billType: 'electricity',
        billMonth: 'January',
        billYear: 2024,
        previousReading: 1500,
        currentReading: 1650,
        unitsConsumed: 150,
        ratePerUnit: 6.5,
        fixedCharges: 150,
        amount: 1125,
        dueDate: '2024-01-31',
        paidDate: '2024-01-25',
        status: 'paid',
        billNumber: 'EB-2024-001',
        providerName: 'BESCOM',
        paymentMethod: 'online',
        transactionId: 'TXN123456789'
      },
      {
        id: '2',
        unitId: '1',
        billType: 'water',
        billMonth: 'January',
        billYear: 2024,
        amount: 800,
        dueDate: '2024-01-31',
        status: 'pending',
        billNumber: 'WB-2024-001',
        providerName: 'BWSSB'
      }
    ],
    vehicles: [
      {
        id: '1',
        unitId: '1',
        type: 'car',
        plateNumber: 'KA-01-AB-1234',
        model: 'Honda City',
        color: 'White',
        ownerName: 'John Doe',
        passType: 'resident',
        passNumber: 'P-001',
        passIssueDate: '2024-01-01',
        passExpiryDate: '2024-12-31',
        isActive: true
      }
    ],
    domesticStaff: [
      {
        id: '1',
        name: 'Priya Sharma',
        phone: '+91-9876543220',
        address: '123 Main Street',
        idType: 'aadhar',
        idNumber: '1234-5678-9012',
        unitId: '1',
        serviceType: 'maid',
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        workingHours: '9:00 AM - 12:00 PM',
        salary: 8000,
        joinDate: '2023-06-01',
        isActive: true,
        accessEnabled: true,
        emergencyContact: '+91-9876543221',
        verificationStatus: 'verified',
        verifiedBy: 'Society Admin',
        verifiedAt: '2023-06-02',
        entryExitLogs: []
      }
    ],
    maintenanceHistory: []
  },
  { 
    id: '2', 
    number: 'A-102', 
    block: 'A', 
    floor: 1, 
    type: '3BHK', 
    sqft: 1500, 
    ownerId: '2',
    ownerName: 'Jane Smith',
    ownerPhone: '+91-9876543211',
    ownerEmail: 'jane@example.com',
    tenantId: '3',
    tenantName: 'Mike Johnson',
    isRented: true,
    isOccupied: true, 
    monthlyMaintenance: 4200,
    monthlyRent: 35000,
    securityDeposit: 70000,
    parkingCount: 2,
    balconyCount: 3,
    bathroomCount: 3,
    facingDirection: 'South',
    furnishingStatus: 'furnished',
    registrationDate: '2023-02-01',
    agreementStartDate: '2024-01-01',
    agreementEndDate: '2024-12-31',
    tenantHistory: [],
    utilityBills: [],
    vehicles: [],
    domesticStaff: [],
    maintenanceHistory: []
  }
];

// Rest of the existing mock data continues as before...
const mockResidents: Resident[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+91-9876543210',
    unitId: '1',
    type: 'owner',
    familyMembers: [
      { id: '1', name: 'Jane Doe', relation: 'Wife', age: 32, phone: '+91-9876543211' },
      { id: '2', name: 'Jack Doe', relation: 'Son', age: 8 }
    ],
    moveInDate: '2023-01-15',
    emergencyContact: { name: 'Emergency Contact', phone: '+91-9876543299', relation: 'Brother' },
    isActive: true
  }
];

const mockBills: MaintenanceBill[] = [
  {
    id: '1',
    unitId: '1',
    month: 'January',
    year: 2024,
    amount: 3500,
    dueDate: '2024-01-31',
    status: 'paid',
    paidDate: '2024-01-25',
    breakdown: [
      { item: 'Maintenance', amount: 2500 },
      { item: 'Water Charges', amount: 500 },
      { item: 'Electricity (Common)', amount: 300 },
      { item: 'Security', amount: 200 }
    ]
  }
];

const mockComplaints: Complaint[] = [
  {
    id: '1',
    title: 'Elevator Not Working',
    description: 'The elevator in Block A has been out of order for 2 days',
    category: 'maintenance',
    priority: 'high',
    status: 'in-progress',
    submittedBy: 'John Doe',
    unitId: '1',
    assignedTo: 'Maintenance Team',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-16T09:00:00Z'
  }
];

const mockNotices: Notice[] = [
  {
    id: '1',
    title: 'Society Annual Meeting',
    content: 'Annual General Meeting will be held on February 15, 2024, at 6:00 PM in the community hall.',
    type: 'general',
    publishedBy: 'Society Admin',
    publishedAt: '2024-01-10T09:00:00Z',
    targetAudience: 'all'
  }
];

// Continue with the rest of existing mock data...
const mockAmenities: Amenity[] = [
  {
    id: '1',
    name: 'Community Hall',
    description: 'Spacious hall for events and gatherings, perfect for birthdays, receptions, and community events',
    category: 'event',
    amenityType: 'paid',
    location: 'Ground Floor, Block A',
    capacity: 100,
    dailyRate: 3000,
    operatingHours: { open: '08:00', close: '23:00' },
    advanceBookingDays: 30,
    maxBookingDuration: 12,
    isActive: true,
    requiresApproval: true,
    rules: [
      'No smoking allowed',
      'Clean up after use',
      'Maximum 100 guests',
      'Security deposit required',
      'Advance booking required'
    ],
    amenities: ['Tables', 'Chairs', 'Sound System', 'Air Conditioning', 'Kitchen Access'],
    images: []
  },
  {
    id: '2',
    name: 'Roof Garden',
    description: 'Beautiful rooftop garden with city views, ideal for outdoor events and celebrations',
    category: 'event',
    amenityType: 'paid',
    location: 'Rooftop, Block A',
    capacity: 150,
    dailyRate: 2500,
    operatingHours: { open: '06:00', close: '22:00' },
    advanceBookingDays: 30,
    maxBookingDuration: 10,
    isActive: true,
    requiresApproval: true,
    rules: [
      'No loud music after 10 PM',
      'Maximum 150 guests',
      'Decorations must be eco-friendly',
      'Clean up mandatory',
      'Weather dependent'
    ],
    amenities: ['Garden Setting', 'City Views', 'Seating Area', 'Water Connection', 'Lighting'],
    images: []
  },
  {
    id: '3',
    name: 'Fitness Gym',
    description: 'Fully equipped modern gym with cardio and strength training equipment',
    category: 'fitness',
    amenityType: 'time_slot',
    location: 'Ground Floor, Block B',
    maxSlots: 20,
    operatingHours: { open: '06:00', close: '22:00' },
    slotDuration: 60,
    advanceBookingDays: 7,
    maxBookingDuration: 2,
    isActive: true,
    requiresApproval: false,
    rules: [
      'Wear proper workout attire',
      'Wipe equipment after use',
      'Maximum 2 hours per session',
      'No personal trainers without permission',
      'Follow gym etiquette'
    ],
    equipment: ['Treadmills', 'Weight Machines', 'Free Weights', 'Yoga Mats', 'Dumbbells'],
    images: [],
    maintenanceSchedule: [
      { day: 'sunday', startTime: '08:00', endTime: '10:00', type: 'cleaning', recurring: true }
    ]
  },
  {
    id: '4',
    name: 'Swimming Pool',
    description: 'Olympic-size swimming pool with separate kids area and poolside amenities',
    category: 'fitness',
    amenityType: 'time_slot',
    location: 'Pool Area, Block C',
    maxSlots: 10,
    operatingHours: { open: '06:00', close: '22:00' },
    slotDuration: 90,
    advanceBookingDays: 7,
    maxBookingDuration: 3,
    isActive: true,
    requiresApproval: false,
    rules: [
      'Swimming attire mandatory',
      'Children must be supervised',
      'No diving in shallow end',
      'Maximum 3 hours per session',
      'Pool capacity: 10 people per slot'
    ],
    amenities: ['Olympic Pool', 'Kids Pool', 'Changing Rooms', 'Showers', 'Pool Equipment'],
    images: [],
    maintenanceSchedule: [
      { day: 'monday', startTime: '07:00', endTime: '09:00', type: 'cleaning', recurring: true },
      { day: 'friday', startTime: '07:00', endTime: '09:00', type: 'cleaning', recurring: true }
    ]
  },
  {
    id: '5',
    name: 'Tennis Court',
    description: 'Professional tennis court with night lighting and equipment rental',
    category: 'sports',
    amenityType: 'time_slot',
    location: 'Sports Complex',
    maxSlots: 4,
    hourlyRate: 200,
    operatingHours: { open: '06:00', close: '22:00' },
    slotDuration: 60,
    advanceBookingDays: 14,
    maxBookingDuration: 2,
    isActive: true,
    requiresApproval: false,
    rules: [
      'Tennis shoes mandatory',
      'Maximum 4 players per court',
      'Equipment rental available',
      'Court time strictly enforced'
    ],
    equipment: ['Tennis Nets', 'Court Lighting', 'Seating Area'],
    images: []
  },
  {
    id: '6',
    name: 'Children\'s Play Area',
    description: 'Safe and fun playground for children with various play equipment',
    category: 'recreation',
    amenityType: 'free',
    location: 'Central Garden',
    operatingHours: { open: '06:00', close: '20:00' },
    advanceBookingDays: 0,
    isActive: true,
    requiresApproval: false,
    rules: [
      'Children must be supervised',
      'Age limit: 2-12 years',
      'No food in play area',
      'Keep area clean'
    ],
    equipment: ['Slides', 'Swings', 'See-saws', 'Climbing Frames', 'Sand Pit'],
    images: []
  }
];

const mockBookings: AmenityBooking[] = [
  {
    id: '1',
    amenityId: '1',
    bookedBy: 'John Doe',
    unitId: '1',
    date: '2024-01-25',
    startTime: '18:00',
    endTime: '22:00',
    totalAmount: 3000,
    status: 'confirmed',
    purpose: 'Birthday Party',
    guestCount: 25,
    paymentStatus: 'paid',
    approvalStatus: 'approved',
    bookedAt: '2024-01-20T10:00:00Z'
  },
  {
    id: '2',
    amenityId: '3',
    bookedBy: 'Jane Smith',
    unitId: '2',
    timeSlots: [
      {
        id: '1',
        date: '2024-01-26',
        startTime: '07:00',
        endTime: '08:00'
      }
    ],
    totalAmount: 0,
    status: 'confirmed',
    paymentStatus: 'paid',
    bookedAt: '2024-01-25T09:00:00Z'
  }
];

// Service Management Mock Data
const mockServiceCategories: ServiceCategory[] = [
  { id: '1', name: 'Plumbing', description: 'Water leaks, pipe repairs, fixture installation', icon: 'Wrench', isActive: true },
  { id: '2', name: 'Electrical', description: 'Wiring, fan installation, electrical repairs', icon: 'Zap', isActive: true },
  { id: '3', name: 'Carpentry', description: 'Furniture repair, door/window fixes', icon: 'Hammer', isActive: true },
  { id: '4', name: 'Appliance Repair', description: 'AC, washing machine, refrigerator repair', icon: 'Settings', isActive: true },
  { id: '5', name: 'Cleaning', description: 'Deep cleaning, pest control, sanitization', icon: 'Sparkles', isActive: true },
  { id: '6', name: 'Painting', description: 'Wall painting, touch-ups, interior decoration', icon: 'Paintbrush', isActive: true },
];

const mockServiceProviders: ServiceProvider[] = [
  {
    id: '1',
    name: 'Ramesh Kumar',
    phone: '+91-9876543240',
    email: 'ramesh.plumber@example.com',
    type: 'internal',
    serviceCategories: [
      { id: '1', name: 'Plumbing', isActive: true },
      { id: '6', name: 'Painting', isActive: true }
    ],
    experience: 8,
    licenses: ['Plumbing License - KAR2023'],
    rateType: 'hourly',
    hourlyRate: 300,
    availability: {
      monday: { start: '09:00', end: '18:00', available: true },
      tuesday: { start: '09:00', end: '18:00', available: true },
      wednesday: { start: '09:00', end: '18:00', available: true },
      thursday: { start: '09:00', end: '18:00', available: true },
      friday: { start: '09:00', end: '18:00', available: true },
      saturday: { start: '09:00', end: '15:00', available: true },
      sunday: { start: '', end: '', available: false }
    },
    isVerified: true,
    rating: 4.6,
    totalReviews: 28,
    isActive: true,
    joinedDate: '2023-03-15',
    address: 'Society Staff Quarters',
    emergencyContact: '+91-9876543241'
  }
];

const mockServiceRequests: ServiceRequest[] = [
  {
    id: '1',
    title: 'Kitchen Tap Leaking',
    description: 'The kitchen tap has been dripping continuously for 2 days. Water wastage is high.',
    category: 'Plumbing',
    priority: 'medium',
    status: 'assigned',
    requestedBy: 'John Doe',
    unitId: '1',
    preferredDate: '2024-01-22',
    preferredTime: '10:00 AM',
    assignedTo: '1',
    assignedAt: '2024-01-21T09:30:00Z',
    estimatedCost: 800,
    communications: [],
    createdAt: '2024-01-21T08:00:00Z',
    updatedAt: '2024-01-21T09:30:00Z',
    paymentStatus: 'pending'
  }
];

const mockWorkOrders: WorkOrder[] = [
  {
    id: '1',
    title: 'Common Area Lighting Repair',
    description: 'Replace faulty LED lights in the main lobby and corridor',
    type: 'maintenance',
    priority: 'medium',
    status: 'approved',
    assignedTo: '1',
    location: 'Building A - Lobby & Corridor',
    estimatedHours: 4,
    estimatedCost: 2500,
    materials: [],
    startDate: '2024-01-24',
    createdBy: 'Society Admin',
    createdAt: '2024-01-20T11:00:00Z',
    updatedAt: '2024-01-21T16:00:00Z',
    approvedBy: 'Society Admin',
    approvedAt: '2024-01-21T16:00:00Z'
  }
];

// Mock maintenance transactions
const mockMaintenanceTransactions: MaintenanceTransaction[] = [
  {
    id: '1',
    unitId: '1',
    type: 'income',
    category: 'maintenance_fee',
    amount: 3500,
    description: 'Monthly maintenance payment - January 2024',
    date: '2024-01-25',
    paymentMethod: 'online',
    transactionId: 'TXN123456789',
    status: 'completed',
    createdBy: 'John Doe'
  },
  {
    id: '2',
    unitId: '1',
    type: 'expense',
    category: 'repair',
    amount: 850,
    description: 'Plumbing repair in bathroom',
    date: '2024-01-15',
    paymentMethod: 'cash',
    status: 'completed',
    createdBy: 'Society Admin'
  },
  {
    id: '3',
    unitId: '1',
    type: 'income',
    category: 'penalty',
    amount: 200,
    description: 'Late payment penalty - December 2023',
    date: '2024-01-05',
    paymentMethod: 'online',
    status: 'completed',
    createdBy: 'Society Admin'
  }
];

const mockDashboardStats: DashboardStats = {
  totalUnits: 120,
  occupiedUnits: 98,
  totalResidents: 342,
  pendingComplaints: 12,
  overduePayments: 8,
  monthlyCollection: 425000,
  recentVisitors: 45,
  activeBookings: 6,
  totalServiceProviders: 12,
  activeServiceRequests: 8,
  completedServiceRequests: 156,
  averageServiceRating: 4.6,
  totalVehicles: 145,
  totalDomesticStaff: 78,
  activeAmenitySubscriptions: 34,
  totalAnnouncements: 12,
  totalAmenities: 6,
  amenityRevenue: 45000
};

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [units, setUnits] = useState<Unit[]>(mockUnits);
  const [residents] = useState<Resident[]>(mockResidents);
  const [bills] = useState<MaintenanceBill[]>(mockBills);
  const [complaints, setComplaints] = useState<Complaint[]>(mockComplaints);
  const [notices, setNotices] = useState<Notice[]>(mockNotices);
  const [visitors, setVisitors] = useState<Visitor[]>(mockVisitors);
  const [amenities, setAmenities] = useState<Amenity[]>(mockAmenities);
  const [bookings, setBookings] = useState<AmenityBooking[]>(mockBookings);
  const [vendors, setVendors] = useState<Vendor[]>(mockVendors);
  const [documents, setDocuments] = useState<Document[]>(mockDocuments);
  const [dashboardStats] = useState<DashboardStats>(mockDashboardStats);
  
  // Service Management State
  const [serviceProviders, setServiceProviders] = useState<ServiceProvider[]>(mockServiceProviders);
  const [serviceCategories] = useState<ServiceCategory[]>(mockServiceCategories);
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(mockServiceRequests);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(mockWorkOrders);
  
  // New State
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([]);
  const [serviceTypes] = useState<ServiceType[]>([]);
  const [amenitySubscriptions] = useState<AmenitySubscription[]>([]);
  const [maintenanceTransactions, setMaintenanceTransactions] = useState<MaintenanceTransaction[]>(mockMaintenanceTransactions);

  // Utility functions for amenity booking
  const generateTimeSlots = (amenity: Amenity, date: string): string[] => {
    const slots: string[] = [];
    const [openHour, openMinute] = amenity.operatingHours.open.split(':').map(Number);
    const [closeHour, closeMinute] = amenity.operatingHours.close.split(':').map(Number);
    
    const slotDuration = amenity.slotDuration || 60;
    
    let currentTime = openHour * 60 + openMinute;
    const endTime = closeHour * 60 + closeMinute;
    
    while (currentTime < endTime) {
      const hours = Math.floor(currentTime / 60);
      const minutes = currentTime % 60;
      const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
      slots.push(timeString);
      currentTime += slotDuration;
    }
    
    return slots;
  };

  const getAmenityAvailability = (amenityId: string, date: string): AmenityAvailability | null => {
    const amenity = amenities.find(a => a.id === amenityId);
    if (!amenity || amenity.amenityType !== 'time_slot') return null;

    const allSlots = generateTimeSlots(amenity, date);
    const dayBookings = bookings.filter(b => 
      b.amenityId === amenityId && 
      b.status === 'confirmed' &&
      (b.date === date || b.timeSlots?.some(slot => slot.date === date))
    );

    const slotsAvailability = allSlots.map(time => {
      const bookedCount = dayBookings.filter(booking => {
        if (booking.timeSlots) {
          return booking.timeSlots.some(slot => 
            slot.date === date && slot.startTime === time
          );
        }
        return false;
      }).length;

      return {
        time,
        available: (amenity.maxSlots || 1) - bookedCount,
        booked: bookedCount,
        total: amenity.maxSlots || 1
      };
    });

    // Check for maintenance slots
    const dayOfWeek = new Date(date).toLocaleDateString('en', { weekday: 'lowercase' });
    const maintenanceSlots = amenity.maintenanceSchedule?.filter(
      schedule => schedule.day === dayOfWeek
    ).map(schedule => schedule.startTime) || [];

    return {
      amenityId,
      date,
      slots: slotsAvailability,
      maintenanceSlots
    };
  };

  const checkBookingConflicts = (amenityId: string, timeSlots: TimeSlot[]): boolean => {
    const amenity = amenities.find(a => a.id === amenityId);
    if (!amenity) return true;

    for (const slot of timeSlots) {
      const availability = getAmenityAvailability(amenityId, slot.date);
      if (!availability) continue;

      const slotAvailability = availability.slots.find(s => s.time === slot.startTime);
      if (!slotAvailability || slotAvailability.available <= 0) {
        return true; // Conflict found
      }

      // Check maintenance conflicts
      if (availability.maintenanceSlots?.includes(slot.startTime)) {
        return true; // Maintenance conflict
      }
    }

    return false; // No conflicts
  };

  // Unit Management Functions
  const addUnit = (unit: Omit<Unit, 'id' | 'tenantHistory' | 'utilityBills' | 'vehicles' | 'domesticStaff' | 'maintenanceHistory'>) => {
    const newUnit: Unit = {
      ...unit,
      id: Date.now().toString(),
      tenantHistory: [],
      utilityBills: [],
      vehicles: [],
      domesticStaff: [],
      maintenanceHistory: [],
    };
    setUnits(prev => [newUnit, ...prev]);
  };

  const updateUnit = (id: string, updates: Partial<Unit>) => {
    setUnits(prev => 
      prev.map(unit => 
        unit.id === id ? { ...unit, ...updates } : unit
      )
    );
  };

  // Vehicle Management Functions
  const addVehicle = (vehicle: Omit<Vehicle, 'id'>) => {
    const newVehicle: Vehicle = {
      ...vehicle,
      id: Date.now().toString(),
    };
    
    setUnits(prev => 
      prev.map(unit => 
        unit.id === vehicle.unitId 
          ? { ...unit, vehicles: [...unit.vehicles, newVehicle] }
          : unit
      )
    );
  };

  const updateVehicle = (id: string, updates: Partial<Vehicle>) => {
    setUnits(prev => 
      prev.map(unit => ({
        ...unit,
        vehicles: unit.vehicles.map(vehicle => 
          vehicle.id === id ? { ...vehicle, ...updates } : vehicle
        )
      }))
    );
  };

  const deleteVehicle = (id: string) => {
    setUnits(prev => 
      prev.map(unit => ({
        ...unit,
        vehicles: unit.vehicles.filter(vehicle => vehicle.id !== id)
      }))
    );
  };

  // Domestic Staff Management Functions
  const addDomesticStaff = (staff: Omit<DomesticStaff, 'id'>) => {
    const newStaff: DomesticStaff = {
      ...staff,
      id: Date.now().toString(),
    };
    
    setUnits(prev => 
      prev.map(unit => 
        unit.id === staff.unitId 
          ? { ...unit, domesticStaff: [...unit.domesticStaff, newStaff] }
          : unit
      )
    );
  };

  const updateDomesticStaff = (id: string, updates: Partial<DomesticStaff>) => {
    setUnits(prev => 
      prev.map(unit => ({
        ...unit,
        domesticStaff: unit.domesticStaff.map(staff => 
          staff.id === id ? { ...staff, ...updates } : staff
        )
      }))
    );
  };

  const deleteDomesticStaff = (id: string) => {
    setUnits(prev => 
      prev.map(unit => ({
        ...unit,
        domesticStaff: unit.domesticStaff.filter(staff => staff.id !== id)
      }))
    );
  };

  const addComplaint = (complaint: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newComplaint: Complaint = {
      ...complaint,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setComplaints(prev => [newComplaint, ...prev]);
  };

  const updateComplaint = (id: string, updates: Partial<Complaint>) => {
    setComplaints(prev => 
      prev.map(complaint => 
        complaint.id === id 
          ? { ...complaint, ...updates, updatedAt: new Date().toISOString() }
          : complaint
      )
    );
  };

  const addNotice = (notice: Omit<Notice, 'id'>) => {
    const newNotice: Notice = {
      ...notice,
      id: Date.now().toString(),
    };
    setNotices(prev => [newNotice, ...prev]);
  };

  // Visitor Management Functions
  const addVisitor = (visitor: Omit<Visitor, 'id'>) => {
    const newVisitor: Visitor = {
      ...visitor,
      id: Date.now().toString(),
    };
    setVisitors(prev => [newVisitor, ...prev]);
  };

  const updateVisitor = (id: string, updates: Partial<Visitor>) => {
    setVisitors(prev => 
      prev.map(visitor => 
        visitor.id === id ? { ...visitor, ...updates } : visitor
      )
    );
  };

  const deleteVisitor = (id: string) => {
    setVisitors(prev => prev.filter(visitor => visitor.id !== id));
  };

  const checkOutVisitor = (id: string) => {
    setVisitors(prev => 
      prev.map(visitor => 
        visitor.id === id 
          ? { ...visitor, exitTime: new Date().toISOString() }
          : visitor
      )
    );
  };

  const addBooking = (booking: Omit<AmenityBooking, 'id'>) => {
    const newBooking: AmenityBooking = {
      ...booking,
      id: Date.now().toString(),
    };
    setBookings(prev => [newBooking, ...prev]);
  };

  const updateBooking = (id: string, updates: Partial<AmenityBooking>) => {
    setBookings(prev => 
      prev.map(booking => 
        booking.id === id ? { ...booking, ...updates } : booking
      )
    );
  };

  const cancelBooking = (id: string, reason: string) => {
    setBookings(prev => 
      prev.map(booking => 
        booking.id === id 
          ? { 
              ...booking, 
              status: 'cancelled',
              cancelledAt: new Date().toISOString(),
              cancellationReason: reason
            } 
          : booking
      )
    );
  };

  const addUtilityBill = (bill: Omit<UtilityBill, 'id'>) => {
    const newBill: UtilityBill = {
      ...bill,
      id: Date.now().toString(),
    };
    
    setUnits(prev => 
      prev.map(unit => 
        unit.id === bill.unitId 
          ? { ...unit, utilityBills: [newBill, ...unit.utilityBills] }
          : unit
      )
    );
  };

  const updateUtilityBill = (id: string, updates: Partial<UtilityBill>) => {
    setUnits(prev => 
      prev.map(unit => ({
        ...unit,
        utilityBills: unit.utilityBills.map(bill => 
          bill.id === id ? { ...bill, ...updates } : bill
        )
      }))
    );
  };

  const addTenantHistory = (unitId: string, tenant: Omit<TenantHistory, 'id'>) => {
    const newTenant: TenantHistory = {
      ...tenant,
      id: Date.now().toString(),
    };
    
    setUnits(prev => 
      prev.map(unit => 
        unit.id === unitId 
          ? { ...unit, tenantHistory: [newTenant, ...unit.tenantHistory] }
          : unit
      )
    );
  };

  // Service Management Functions
  const addServiceProvider = (provider: Omit<ServiceProvider, 'id' | 'joinedDate' | 'rating' | 'totalReviews'>) => {
    const newProvider: ServiceProvider = {
      ...provider,
      id: Date.now().toString(),
      joinedDate: new Date().toISOString(),
      rating: 0,
      totalReviews: 0,
    };
    setServiceProviders(prev => [newProvider, ...prev]);
  };

  const updateServiceProvider = (id: string, updates: Partial<ServiceProvider>) => {
    setServiceProviders(prev => 
      prev.map(provider => 
        provider.id === id ? { ...provider, ...updates } : provider
      )
    );
  };

  const deleteServiceProvider = (id: string) => {
    setServiceProviders(prev => prev.filter(provider => provider.id !== id));
  };

  const addServiceRequest = (request: Omit<ServiceRequest, 'id' | 'createdAt' | 'updatedAt' | 'communications'>) => {
    const newRequest: ServiceRequest = {
      ...request,
      id: Date.now().toString(),
      communications: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setServiceRequests(prev => [newRequest, ...prev]);
  };

  const updateServiceRequest = (id: string, updates: Partial<ServiceRequest>) => {
    setServiceRequests(prev => 
      prev.map(request => 
        request.id === id 
          ? { ...request, ...updates, updatedAt: new Date().toISOString() }
          : request
      )
    );
  };

  const addServiceCommunication = (requestId: string, communication: Omit<ServiceCommunication, 'id' | 'timestamp'>) => {
    const newCommunication: ServiceCommunication = {
      ...communication,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };

    setServiceRequests(prev => 
      prev.map(request => 
        request.id === requestId 
          ? { 
              ...request, 
              communications: [...request.communications, newCommunication],
              updatedAt: new Date().toISOString()
            }
          : request
      )
    );
  };

  const addWorkOrder = (workOrder: Omit<WorkOrder, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newWorkOrder: WorkOrder = {
      ...workOrder,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setWorkOrders(prev => [newWorkOrder, ...prev]);
  };

  const updateWorkOrder = (id: string, updates: Partial<WorkOrder>) => {
    setWorkOrders(prev => 
      prev.map(workOrder => 
        workOrder.id === id 
          ? { ...workOrder, ...updates, updatedAt: new Date().toISOString() }
          : workOrder
      )
    );
  };

  // Financial Management
  const addMaintenanceTransaction = (transaction: Omit<MaintenanceTransaction, 'id'>) => {
    const newTransaction: MaintenanceTransaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setMaintenanceTransactions(prev => [newTransaction, ...prev]);
  };

  const updateMaintenanceTransaction = (id: string, updates: Partial<MaintenanceTransaction>) => {
    setMaintenanceTransactions(prev => 
      prev.map(transaction => 
        transaction.id === id ? { ...transaction, ...updates } : transaction
      )
    );
  };

  // Communication
  const addAnnouncement = (announcement: Omit<Announcement, 'id'>) => {
    const newAnnouncement: Announcement = {
      ...announcement,
      id: Date.now().toString(),
    };
    setAnnouncements(prev => [newAnnouncement, ...prev]);
  };

  const updateAnnouncement = (id: string, updates: Partial<Announcement>) => {
    setAnnouncements(prev => 
      prev.map(announcement => 
        announcement.id === id ? { ...announcement, ...updates } : announcement
      )
    );
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(announcement => announcement.id !== id));
  };

  // Community
  const addAdvertisement = (ad: Omit<Advertisement, 'id' | 'postedAt' | 'views'>) => {
    const newAd: Advertisement = {
      ...ad,
      id: Date.now().toString(),
      postedAt: new Date().toISOString(),
      views: 0,
    };
    setAdvertisements(prev => [newAd, ...prev]);
  };

  const updateAdvertisement = (id: string, updates: Partial<Advertisement>) => {
    setAdvertisements(prev => 
      prev.map(ad => 
        ad.id === id ? { ...ad, ...updates } : ad
      )
    );
  };

  const deleteAdvertisement = (id: string) => {
    setAdvertisements(prev => prev.filter(ad => ad.id !== id));
  };

  const addForumPost = (post: Omit<ForumPost, 'id' | 'postedAt' | 'replies' | 'views' | 'likes'>) => {
    const newPost: ForumPost = {
      ...post,
      id: Date.now().toString(),
      postedAt: new Date().toISOString(),
      replies: [],
      views: 0,
      likes: 0,
    };
    setForumPosts(prev => [newPost, ...prev]);
  };

  const updateForumPost = (id: string, updates: Partial<ForumPost>) => {
    setForumPosts(prev => 
      prev.map(post => 
        post.id === id ? { ...post, ...updates } : post
      )
    );
  };

  const deleteForumPost = (id: string) => {
    setForumPosts(prev => prev.filter(post => post.id !== id));
  };

  // Amenity management
  const addAmenity = (amenity: Omit<Amenity, 'id'>) => {
    const newAmenity: Amenity = {
      ...amenity,
      id: Date.now().toString(),
    };
    setAmenities(prev => [newAmenity, ...prev]);
  };

  const updateAmenity = (id: string, updates: Partial<Amenity>) => {
    setAmenities(prev => 
      prev.map(amenity => 
        amenity.id === id ? { ...amenity, ...updates } : amenity
      )
    );
  };

  const deleteAmenity = (id: string) => {
    setAmenities(prev => prev.filter(amenity => amenity.id !== id));
  };

  // Vendor Management
  const addVendor = (vendor: Omit<Vendor, 'id' | 'rating' | 'totalReviews' | 'joinedDate'>) => {
    const newVendor: Vendor = {
      ...vendor,
      id: Date.now().toString(),
      rating: 0,
      totalReviews: 0,
      joinedDate: new Date().toISOString(),
    };
    setVendors(prev => [newVendor, ...prev]);
  };

  const updateVendor = (id: string, updates: Partial<Vendor>) => {
    setVendors(prev => 
      prev.map(vendor => 
        vendor.id === id ? { ...vendor, ...updates } : vendor
      )
    );
  };

  const deleteVendor = (id: string) => {
    setVendors(prev => prev.filter(vendor => vendor.id !== id));
  };

  // Document Management
  const addDocument = (document: Omit<Document, 'id'>) => {
    const newDocument: Document = {
      ...document,
      id: Date.now().toString(),
    };
    setDocuments(prev => [newDocument, ...prev]);
  };

  const updateDocument = (id: string, updates: Partial<Document>) => {
    setDocuments(prev => 
      prev.map(document => 
        document.id === id ? { ...document, ...updates } : document
      )
    );
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(document => document.id !== id));
  };

  const value = {
    units,
    residents,
    bills,
    complaints,
    notices,
    visitors,
    amenities,
    bookings,
    vendors,
    documents,
    dashboardStats,
    serviceProviders,
    serviceCategories,
    serviceRequests,
    workOrders,
    announcements,
    advertisements,
    forumPosts,
    serviceTypes,
    amenitySubscriptions,
    maintenanceTransactions,
    addComplaint,
    updateComplaint,
    addNotice,
    addVisitor,
    updateVisitor,
    deleteVisitor,
    checkOutVisitor,
    addBooking,
    updateBooking,
    cancelBooking,
    addUnit,
    updateUnit,
    addUtilityBill,
    updateUtilityBill,
    addTenantHistory,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    addDomesticStaff,
    updateDomesticStaff,
    deleteDomesticStaff,
    addServiceProvider,
    updateServiceProvider,
    deleteServiceProvider,
    addServiceRequest,
    updateServiceRequest,
    addServiceCommunication,
    addWorkOrder,
    updateWorkOrder,
    addMaintenanceTransaction,
    updateMaintenanceTransaction,
    addAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    addAdvertisement,
    updateAdvertisement,
    deleteAdvertisement,
    addForumPost,
    updateForumPost,
    deleteForumPost,
    addAmenity,
    updateAmenity,
    deleteAmenity,
    getAmenityAvailability,
    checkBookingConflicts,
    addVendor,
    updateVendor,
    deleteVendor,
    addDocument,
    updateDocument,
    deleteDocument,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};