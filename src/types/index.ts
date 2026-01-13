export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'tenant' | 'owner' | 'security' | 'staff';
  phone: string;
  unitNumber?: string;
  unitId?: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
  profileImage?: string;
  isEmailVerified?: boolean;
  isPhoneVerified?: boolean;
  address?: string;
  joinDate?: string;
  permissions?: string[];
}

export interface Unit {
  id: string;
  number: string;
  block: string;
  floor: number;
  type: string; // 1BHK, 2BHK, etc.
  sqft: number;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  tenantId?: string;
  tenantName?: string;
  isRented: boolean;
  isOccupied: boolean;
  monthlyMaintenance: number;
  parkingCount: number;
  balconyCount?: number;
  bathroomCount?: number;
  facingDirection?: string;
  furnishingStatus?: 'furnished' | 'semi-furnished' | 'unfurnished';
  registrationDate?: string;
  lastRenovationDate?: string;
  monthlyRent?: number;
  securityDeposit?: number;
  agreementStartDate?: string;
  agreementEndDate?: string;
  tenantHistory: TenantHistory[];
  utilityBills: UtilityBill[];
  vehicles: Vehicle[];
  domesticStaff: DomesticStaff[];
  maintenanceHistory: MaintenanceTransaction[];
}

export interface TenantHistory {
  id: string;
  tenantId: string;
  tenantName: string;
  tenantEmail: string;
  tenantPhone: string;
  startDate: string;
  endDate?: string;
  monthlyRent: number;
  securityDeposit: number;
  reasonForLeaving?: string;
  depositRefunded?: boolean;
  depositRefundAmount?: number;
  contractType: 'rental' | 'owner-occupied';
  isActive: boolean;
}

export interface Vehicle {
  id: string;
  unitId: string;
  type: 'car' | 'bike' | 'bicycle' | 'other';
  plateNumber: string;
  model?: string;
  color?: string;
  ownerName: string;
  passType: 'resident' | 'guest' | 'staff';
  passNumber?: string;
  passIssueDate?: string;
  passExpiryDate?: string;
  isActive: boolean;
  registrationDocument?: string;
}

export interface DomesticStaff {
  id: string;
  name: string;
  phone: string;
  address?: string;
  idType: 'aadhar' | 'voter' | 'pan' | 'driving_license' | 'other';
  idNumber: string;
  idDocument?: string;
  photo?: string;
  unitId: string;
  serviceType: 'maid' | 'cook' | 'driver' | 'gardener' | 'security' | 'other';
  workingDays: string[];
  workingHours: string;
  salary?: number;
  joinDate: string;
  endDate?: string;
  isActive: boolean;
  accessEnabled: boolean;
  emergencyContact?: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  verifiedBy?: string;
  verifiedAt?: string;
  entryExitLogs: StaffEntryLog[];
}

export interface StaffEntryLog {
  id: string;
  staffId: string;
  entryTime: string;
  exitTime?: string;
  purpose?: string;
  verifiedBy?: string;
}

export interface UtilityBill {
  id: string;
  unitId: string;
  billType: 'electricity' | 'water' | 'gas' | 'sewage' | 'internet' | 'cable' | 'maintenance' | 'other';
  billMonth: string;
  billYear: number;
  previousReading?: number;
  currentReading?: number;
  unitsConsumed?: number;
  ratePerUnit?: number;
  fixedCharges?: number;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'pending' | 'paid' | 'overdue' | 'disputed';
  billNumber?: string;
  providerId?: string;
  providerName?: string;
  paymentMethod?: 'cash' | 'online' | 'cheque' | 'upi';
  transactionId?: string;
  lateFeesApplied?: number;
  discountApplied?: number;
  notes?: string;
  billDocument?: string;
  paymentReceipt?: string;
}

export interface MaintenanceTransaction {
  id: string;
  unitId?: string;
  type: 'income' | 'expense';
  category: 'maintenance_fee' | 'penalty' | 'amenity_fee' | 'utility_bill' | 'repair' | 'staff_salary' | 'security' | 'cleaning' | 'other';
  amount: number;
  description: string;
  date: string;
  paymentMethod?: 'cash' | 'online' | 'cheque' | 'upi' | 'bank_transfer';
  transactionId?: string;
  receipt?: string;
  status: 'pending' | 'completed' | 'failed';
  dueDate?: string;
  createdBy: string;
  notes?: string;
}

export interface Resident {
  id: string;
  name: string;
  email: string;
  phone: string;
  unitId: string;
  type: 'owner' | 'tenant';
  familyMembers: FamilyMember[];
  moveInDate: string;
  emergencyContact: EmergencyContact;
  isActive: boolean;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
  phone?: string;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relation: string;
}

export interface MaintenanceBill {
  id: string;
  unitId: string;
  month: string;
  year: number;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'pending' | 'paid' | 'overdue';
  breakdown: BillBreakdown[];
}

export interface BillBreakdown {
  item: string;
  amount: number;
  description?: string;
}

export interface Payment {
  id: string;
  billId: string;
  amount: number;
  method: 'online' | 'cash' | 'cheque';
  transactionId?: string;
  paidDate: string;
  receipt: string;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: 'maintenance' | 'security' | 'amenity' | 'noise' | 'other';
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  submittedBy: string;
  unitId: string;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
  images?: string[];
  resolution?: string;
  resolutionDate?: string;
  resolutionBy?: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  type: 'general' | 'urgent' | 'maintenance' | 'event';
  publishedBy: string;
  publishedAt: string;
  expiresAt?: string;
  targetAudience: 'all' | 'owners' | 'tenants' | string[];
  attachments?: string[];
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'notice' | 'event' | 'maintenance' | 'emergency' | 'general';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  publishedBy: string;
  publishedAt: string;
  expiresAt?: string;
  targetAudience: 'all' | 'owners' | 'tenants' | string[];
  attachments?: string[];
  isActive: boolean;
}

export interface Advertisement {
  id: string;
  title: string;
  description: string;
  category: 'sell' | 'buy' | 'rent' | 'service' | 'lost_found' | 'other';
  price?: number;
  currency?: string;
  images?: string[];
  postedBy: string;
  unitId: string;
  contactPhone: string;
  contactEmail?: string;
  status: 'active' | 'sold' | 'expired' | 'removed';
  postedAt: string;
  expiresAt: string;
  views: number;
  isApproved: boolean;
  approvedBy?: string;
  approvedAt?: string;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  category: 'general' | 'maintenance' | 'events' | 'buying_selling' | 'recommendations' | 'other';
  postedBy: string;
  unitId: string;
  postedAt: string;
  replies: ForumReply[];
  views: number;
  likes: number;
  isSticky: boolean;
  isClosed: boolean;
  tags?: string[];
}

export interface ForumReply {
  id: string;
  postId: string;
  content: string;
  repliedBy: string;
  repliedAt: string;
  likes: number;
  parentReplyId?: string;
}

export interface Visitor {
  id: string;
  name: string;
  phone: string;
  purpose: string;
  visitingUnit: string;
  entryTime: string;
  exitTime?: string;
  approvedBy: string;
  vehicleNumber?: string;
  photo?: string;
  idProof?: string;
  isPreApproved: boolean;
  passType?: 'single' | 'daily' | 'weekly' | 'monthly';
  passNumber?: string;
  passValidFrom?: string;
  passValidTo?: string;
  escortRequired: boolean;
  items?: string;
  verifiedBy?: string;
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  category: 'sports' | 'entertainment' | 'event' | 'wellness' | 'business' | 'fitness' | 'recreation' | 'other';
  amenityType: 'free' | 'paid' | 'subscription' | 'time_slot';
  location: string;
  capacity?: number;
  maxSlots?: number; // For time-slot based amenities like gym/pool
  
  // Pricing
  hourlyRate?: number;
  dailyRate?: number;
  monthlyRate?: number;
  
  // Time management
  operatingHours: {
    open: string; // "06:00"
    close: string; // "22:00"
  };
  slotDuration?: number; // minutes
  advanceBookingDays: number;
  maxBookingDuration?: number; // hours per booking
  
  // Rules and features
  isActive: boolean;
  requiresApproval: boolean;
  rules: string[];
  equipment?: string[];
  amenities?: string[];
  images?: string[];
  
  // Maintenance
  maintenanceSchedule?: MaintenanceSchedule[];
  lastMaintenanceDate?: string;
  nextMaintenanceDate?: string;
}

export interface MaintenanceSchedule {
  day: string; // 'monday', 'tuesday', etc.
  startTime: string;
  endTime: string;
  type: 'cleaning' | 'repair' | 'inspection';
  recurring: boolean;
}

export interface AmenityBooking {
  id: string;
  amenityId: string;
  bookedBy: string;
  unitId: string;
  
  // Event bookings (full day/specific duration)
  date?: string;
  startTime?: string;
  endTime?: string;
  
  // Time slot bookings (gym/pool)
  timeSlots?: TimeSlot[];
  
  // Booking details
  purpose?: string;
  guestCount?: number;
  specialRequests?: string;
  equipmentRequested?: string[];
  
  // Financial
  totalAmount: number;
  securityDeposit?: number;
  
  // Status
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
  paymentStatus: 'pending' | 'paid' | 'refunded' | 'partially_refunded';
  approvalStatus?: 'pending' | 'approved' | 'rejected';
  
  // Metadata
  bookedAt: string;
  confirmedAt?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  
  // Payment
  paymentMethod?: string;
  transactionId?: string;
  
  // Check-in/out
  checkedInAt?: string;
  checkedOutAt?: string;
  attendanceCount?: number;
  
  // Feedback
  rating?: number;
  review?: string;
  reviewDate?: string;
}

export interface TimeSlot {
  id: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  isRecurring?: boolean;
  recurringDays?: string[]; // ['monday', 'wednesday', 'friday']
  recurringEndDate?: string;
}

export interface AmenityAvailability {
  amenityId: string;
  date: string;
  slots: {
    time: string;
    available: number;
    booked: number;
    total: number;
  }[];
  maintenanceSlots?: string[];
}

export interface AmenitySubscription {
  id: string;
  amenityId: string;
  subscribedBy: string;
  unitId: string;
  subscriptionType: 'monthly' | 'quarterly' | 'yearly';
  startDate: string;
  endDate: string;
  amount: number;
  status: 'active' | 'expired' | 'cancelled' | 'suspended';
  paymentStatus: 'pending' | 'paid' | 'overdue';
  autoRenewal: boolean;
  usageCount: number;
  maxUsage?: number;
  subscribedAt: string;
  benefits?: string[];
  restrictions?: string[];
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  phone: string;
  email?: string;
  address?: string;
  services: string[];
  description?: string;
  gstin?: string;
  panNumber?: string;
  contractStartDate?: string;
  contractEndDate?: string;
  monthlyRate?: number;
  rating: number;
  totalReviews: number;
  isVerified: boolean;
  isActive: boolean;
  joinedDate: string;
  lastUpdated?: string;
  documents?: string[];
  emergencyContact?: string;
  workingHours?: string;
  availableDays?: string[];
}

export interface Document {
  id: string;
  title: string;
  description?: string;
  category: string;
  fileName: string;
  fileUrl: string;
  fileType?: string;
  fileSize?: string;
  version?: string;
  uploadedBy: string;
  uploadedAt: string;
  lastModified?: string;
  accessLevel: 'all' | 'owners' | 'tenants' | 'admin';
  tags: string[];
  expiryDate?: string;
  isActive?: boolean;
  requiresApproval?: boolean;
  downloadCount?: number;
}

// Service Management Types
export interface ServiceProvider {
  id: string;
  name: string;
  phone: string;
  email?: string;
  type: 'internal' | 'external';
  serviceCategories: ServiceCategory[];
  experience: number;
  licenses?: string[];
  certifications?: string[];
  gstin?: string;
  rateType: 'hourly' | 'fixed' | 'negotiable';
  hourlyRate?: number;
  fixedRates?: { [serviceType: string]: number };
  availability: {
    monday: { start: string; end: string; available: boolean };
    tuesday: { start: string; end: string; available: boolean };
    wednesday: { start: string; end: string; available: boolean };
    thursday: { start: string; end: string; available: boolean };
    friday: { start: string; end: string; available: boolean };
    saturday: { start: string; end: string; available: boolean };
    sunday: { start: string; end: string; available: boolean };
  };
  isVerified: boolean;
  rating: number;
  totalReviews: number;
  isActive: boolean;
  joinedDate: string;
  profilePicture?: string;
  address?: string;
  emergencyContact?: string;
  notes?: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  isActive: boolean;
}

export interface ServiceType {
  id: string;
  name: string;
  category: string;
  description?: string;
  defaultPrice?: number;
  priceType: 'hourly' | 'fixed' | 'per_visit' | 'negotiable';
  estimatedDuration?: number;
  isActive: boolean;
}

export interface ServiceRequest {
  id: string;
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'new' | 'assigned' | 'in-progress' | 'on-hold' | 'completed' | 'cancelled';
  requestedBy: string;
  unitId: string;
  preferredDate?: string;
  preferredTime?: string;
  assignedTo?: string;
  assignedAt?: string;
  startedAt?: string;
  completedAt?: string;
  estimatedCost?: number;
  actualCost?: number;
  materials?: ServiceMaterial[];
  images?: string[];
  communications: ServiceCommunication[];
  createdAt: string;
  updatedAt: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentMethod?: 'cash' | 'online' | 'society-funded';
  invoiceNumber?: string;
  rating?: number;
  review?: string;
  reviewDate?: string;
}

export interface ServiceMaterial {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  costPerUnit: number;
  totalCost: number;
  providedBy: 'customer' | 'service-provider' | 'society';
}

export interface ServiceCommunication {
  id: string;
  from: string;
  to: string;
  message: string;
  timestamp: string;
  type: 'message' | 'status-update' | 'system';
  attachments?: string[];
}

export interface WorkOrder {
  id: string;
  title: string;
  description: string;
  type: 'maintenance' | 'repair' | 'installation' | 'inspection';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'draft' | 'approved' | 'in-progress' | 'completed' | 'cancelled';
  assignedTo: string;
  location: string;
  estimatedHours: number;
  actualHours?: number;
  estimatedCost: number;
  actualCost?: number;
  materials: ServiceMaterial[];
  startDate: string;
  endDate?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  completionNotes?: string;
  images?: string[];
}

export interface ServiceReport {
  period: string;
  totalRequests: number;
  completedRequests: number;
  averageResolutionTime: number;
  mostRequestedServices: { category: string; count: number }[];
  topRatedProviders: { providerId: string; name: string; rating: number }[];
  totalRevenue?: number;
  totalExpenses?: number;
}

export interface FinancialReport {
  period: string;
  type: 'monthly' | 'quarterly' | 'yearly';
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
  incomeBreakdown: { category: string; amount: number }[];
  expenseBreakdown: { category: string; amount: number }[];
  defaulters: { unitId: string; amount: number; months: string[] }[];
  collectionRate: number;
  pendingAmount: number;
  overdueAmount: number;
}

export interface DashboardStats {
  totalUnits: number;
  occupiedUnits: number;
  totalResidents: number;
  pendingComplaints: number;
  overduePayments: number;
  monthlyCollection: number;
  recentVisitors: number;
  activeBookings: number;
  totalServiceProviders?: number;
  activeServiceRequests?: number;
  completedServiceRequests?: number;
  averageServiceRating?: number;
  totalVehicles?: number;
  totalDomesticStaff?: number;
  activeAmenitySubscriptions?: number;
  totalAnnouncements?: number;
  totalAmenities?: number;
  amenityRevenue?: number;
}