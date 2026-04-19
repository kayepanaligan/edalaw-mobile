export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  email?: string;
  mobile: string;
  idImageUrl?: string;
  selfieUrl?: string;
  consentGiven: boolean;
  createdAt: string;
}

export type VisitStatus = 'pending' | 'approved' | 'cancelled' | 'completed';

export interface Visit {
  id: string;
  userId: string;
  facility: string;
  personToVisit: string;
  purpose: string;
  date: string;
  time: string;
  status: VisitStatus;
  qrCode?: string;
  createdAt: string;
}

export interface Facility {
  id: string;
  name: string;
  address: string;
  availableSlots: string[];
}

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: UserProfile | null;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: 'visit_approved' | 'visit_cancelled' | 'visit_reminder' | 'general';
}

export interface OTPData {
  mobile: string;
  otp: string;
  expiresAt: string;
}

export type EBurolStatus = 'pending' | 'approved' | 'rejected' | 'scheduled' | 'completed';

export interface EBurolRequest {
  id: string;
  userId: string;
  deceasedName: string;
  relationship: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  status: EBurolStatus;
  sessionLink?: string;
  scheduledDate?: string;
  scheduledTime?: string;
  createdAt: string;
}
