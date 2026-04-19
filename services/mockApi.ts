import type { UserProfile, Visit, Facility, OTPData, EBurolRequest } from '@/types';
import { getVisits, saveVisits, getEBurolRequests, saveEBurolRequests } from '@/lib/storage';

// Mock data
const MOCK_FACILITIES: Facility[] = [
  {
    id: '1',
    name: 'Main Office Building',
    address: '123 Government St, City Hall',
    availableSlots: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'],
  },
  {
    id: '2',
    name: 'Records Department',
    address: '456 Archive Ave, 2nd Floor',
    availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00'],
  },
  {
    id: '3',
    name: 'Legal Services Office',
    address: '789 Justice Blvd, Suite 300',
    availableSlots: ['10:00', '11:00', '13:00', '14:00', '16:00'],
  },
];

const MOCK_CONTACTS = [
  'Juan Dela Cruz',
  'Maria Santos',
  'Pedro Reyes',
  'Ana Garcia',
  'Carlos Mendoza',
  'Luz Villanueva',
  'Jose Ramirez',
  'Rosa Fernandez',
];

let currentOTP: OTPData | null = null;

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function mockSendOTP(mobile: string): Promise<boolean> {
  await delay(1000);
  
  // Generate random 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString(); // 5 minutes
  
  currentOTP = { mobile, otp, expiresAt };
  
  console.log(`[MOCK] OTP sent to ${mobile}: ${otp}`);
  return true;
}

export async function mockVerifyOTP(otp: string): Promise<boolean> {
  await delay(1000);
  
  if (!currentOTP) {
    throw new Error('No OTP request found. Please request OTP first.');
  }
  
  // Check if OTP is expired
  if (new Date() > new Date(currentOTP.expiresAt)) {
    throw new Error('OTP has expired. Please request a new one.');
  }
  
  return otp === currentOTP.otp;
}

export async function mockLogin(
  mobile: string,
  otp: string
): Promise<{ success: boolean; user?: UserProfile; token?: string; error?: string }> {
  await delay(1000);
  
  if (!currentOTP) {
    return { success: false, error: 'No OTP request found. Please login with OTP first.' };
  }
  
  // Check if mobile matches
  if (currentOTP.mobile !== mobile) {
    return { success: false, error: 'Mobile number does not match OTP request.' };
  }
  
  // Check if OTP is expired
  if (new Date() > new Date(currentOTP.expiresAt)) {
    return { success: false, error: 'OTP has expired. Please request a new one.' };
  }
  
  // Verify OTP
  if (otp !== currentOTP.otp) {
    return { success: false, error: 'Invalid OTP code.' };
  }
  
  // Create mock user profile
  const mockUser: UserProfile = {
    id: `user_${Date.now()}`,
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    mobile,
    consentGiven: true,
    createdAt: new Date().toISOString(),
  };
  
  const mockToken = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  currentOTP = null; // Clear OTP after successful login
  
  return { success: true, user: mockUser, token: mockToken };
}

export async function mockCompleteRegistration(
  mobile: string,
  profile: Omit<UserProfile, 'id' | 'createdAt' | 'consentGiven' | 'mobile'>
): Promise<UserProfile> {
  await delay(1500);
  
  const newUser: UserProfile = {
    id: `user_${Date.now()}`,
    ...profile,
    mobile,
    consentGiven: true,
    createdAt: new Date().toISOString(),
  };
  
  currentOTP = null; // Clear OTP after successful registration
  return newUser;
}

export async function mockCreateVisit(
  userId: string,
  visitData: {
    facility: string;
    personToVisit: string;
    purpose: string;
    date: string;
    time: string;
  }
): Promise<Visit> {
  await delay(1500);
  
  const newVisit: Visit = {
    id: `visit_${Date.now()}`,
    userId,
    ...visitData,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  
  // Save to storage
  const existingVisits = await getVisits();
  await saveVisits([...existingVisits, newVisit]);
  
  return newVisit;
}

export async function mockGetVisits(userId: string): Promise<Visit[]> {
  await delay(500);
  
  const allVisits = await getVisits();
  return allVisits.filter(visit => visit.userId === userId);
}

export async function mockGetFacilities(): Promise<Facility[]> {
  await delay(500);
  return MOCK_FACILITIES;
}

export async function mockGetContacts(searchQuery?: string): Promise<string[]> {
  await delay(300);
  
  if (!searchQuery) {
    return MOCK_CONTACTS;
  }
  
  return MOCK_CONTACTS.filter(contact =>
    contact.toLowerCase().includes(searchQuery.toLowerCase())
  );
}

export async function mockGenerateQR(visitId: string): Promise<string> {
  await delay(500);
  
  // Generate QR data (in real app, this would come from backend)
  const qrData = JSON.stringify({
    visitId,
    timestamp: Date.now(),
    signature: `sig_${Math.random().toString(36).substr(2, 9)}`,
  });
  
  return qrData;
}

// For testing purposes - simulates admin approval
export async function mockApproveVisit(visitId: string): Promise<Visit> {
  await delay(1000);
  
  const visits = await getVisits();
  const visitIndex = visits.findIndex(v => v.id === visitId);
  
  if (visitIndex === -1) {
    throw new Error('Visit not found');
  }
  
  const qrCode = await mockGenerateQR(visitId);
  
  visits[visitIndex] = {
    ...visits[visitIndex],
    status: 'approved',
    qrCode,
  };
  
  await saveVisits(visits);
  
  return visits[visitIndex];
}

export async function mockCancelVisit(visitId: string): Promise<Visit> {
  await delay(1000);
  
  const visits = await getVisits();
  const visitIndex = visits.findIndex(v => v.id === visitId);
  
  if (visitIndex === -1) {
    throw new Error('Visit not found');
  }
  
  visits[visitIndex] = {
    ...visits[visitIndex],
    status: 'cancelled',
  };
  
  await saveVisits(visits);
  
  return visits[visitIndex];
}

// ── e-Burol (Virtual Wake Session) ──────────────────────────────────────────

export async function mockCreateEBurolRequest(
  userId: string,
  data: {
    deceasedName: string;
    relationship: string;
    preferredDate: string;
    preferredTime: string;
    notes?: string;
  }
): Promise<EBurolRequest> {
  await delay(1500);

  const newRequest: EBurolRequest = {
    id: `eburol_${Date.now()}`,
    userId,
    ...data,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  const existing = await getEBurolRequests();
  await saveEBurolRequests([...existing, newRequest]);

  return newRequest;
}

export async function mockGetEBurolRequests(userId: string): Promise<EBurolRequest[]> {
  await delay(500);
  const all = await getEBurolRequests();
  return all.filter(r => r.userId === userId);
}

export async function mockApproveEBurolRequest(requestId: string): Promise<EBurolRequest> {
  await delay(1000);
  const all = await getEBurolRequests();
  const idx = all.findIndex(r => r.id === requestId);
  if (idx === -1) throw new Error('Request not found');

  all[idx] = {
    ...all[idx],
    status: 'scheduled',
    scheduledDate: all[idx].preferredDate,
    scheduledTime: all[idx].preferredTime,
    sessionLink: `https://eburol.gov.ph/session/${requestId}`,
  };

  await saveEBurolRequests(all);
  return all[idx];
}

export async function mockCancelEBurolRequest(requestId: string): Promise<EBurolRequest> {
  await delay(800);
  const all = await getEBurolRequests();
  const idx = all.findIndex(r => r.id === requestId);
  if (idx === -1) throw new Error('Request not found');

  all[idx] = { ...all[idx], status: 'rejected' };
  await saveEBurolRequests(all);
  return all[idx];
}
