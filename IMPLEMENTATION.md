# e-Dalaw Visitor Mobile Application

A comprehensive visitor management mobile application built with React Native, Expo, and Nativewind. This app streamlines the visitor registration, scheduling, and entry verification process with a clean, task-oriented workflow.

## Features

### For First-Time Users
1. **Welcome Screen** - Minimal onboarding with logo and purpose statement
2. **Registration** - Mobile/email input with OTP verification
3. **Profile Setup** - Multi-step guided process:
   - Personal details entry
   - ID upload (camera/gallery)
   - Selfie capture for identity matching
4. **Data Privacy Consent** - Scrollable policy with required agreement

### For Returning Users
1. **Home Dashboard** - View active/upcoming visits in card format
   - Color-coded status badges (Pending/Approved/Cancelled/Completed)
   - Quick actions: View Pass, Reschedule, Cancel
   - Pull-to-refresh support
2. **Schedule Tab** - Structured booking flow:
   - Facility selection (dropdown)
   - Person to visit (text input)
   - Purpose input (textarea)
   - Date/time picker with availability
   - Submission confirmation
3. **Pass Tab** - QR code display:
   - Large, scannable QR code
   - "Present this at entry" banner
   - Visit metadata (name, schedule, location)
   - Offline-tolerant (cached QR display)
4. **Profile Tab** - User information management:
   - View/edit personal details
   - Privacy consent status
   - Logout functionality

## Tech Stack

- **Framework**: React Native with Expo SDK 55
- **Routing**: Expo Router (file-based routing)
- **Styling**: Nativewind (Tailwind CSS for React Native)
- **Forms**: React Hook Form + Zod validation
- **Storage**: 
  - AsyncStorage for user profile and visits
  - SecureStore for authentication tokens
- **QR Code**: react-native-qrcode-svg
- **Camera/Media**: expo-camera, expo-image-picker
- **Date/Time**: @react-native-community/datetimepicker
- **Icons**: lucide-react-native

## Project Structure

```
app/
├── (onboarding)/          # Pre-authentication flow
│   ├── welcome.tsx        # Landing screen
│   ├── register.tsx       # Registration form
│   ├── verify-otp.tsx     # OTP verification
│   ├── profile-setup.tsx  # Multi-step profile creation
│   └── privacy-consent.tsx # Data privacy agreement
├── (app)/
│   └── (tabs)/            # Main app with bottom navigation
│       ├── index.tsx      # Home dashboard
│       ├── schedule.tsx   # Visit booking
│       ├── pass.tsx       # QR code pass
│       └── profile.tsx    # User profile
├── _layout.tsx            # Root layout with auth provider
└── index.tsx              # Entry point with auth redirect

components/
├── ui/                    # Base UI components
│   ├── button.tsx
│   ├── icon.tsx
│   └── text.tsx
├── forms/                 # Form components
│   ├── FormField.tsx
│   ├── CustomSelect.tsx
│   ├── CustomDatePicker.tsx
│   └── CheckboxWithLabel.tsx
├── StatusBadge.tsx        # Visit status indicator
├── VisitCard.tsx          # Visit card component
├── StepIndicator.tsx      # Multi-step progress
└── EmptyState.tsx         # Empty state component

contexts/
└── AuthContext.tsx        # Authentication state management

services/
└── mockApi.ts             # Mock API services (replace with real API)

lib/
├── storage.ts             # AsyncStorage/SecureStore utilities
├── theme.ts               # Theme configuration
└── utils.ts               # Utility functions

types/
└── index.ts               # TypeScript type definitions
```

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Run on your device:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your physical device

## User Flow

### New User Journey
1. Open app → Welcome screen
2. Tap "Get Started" → Registration screen
3. Enter mobile number → Receive OTP (check console for code)
4. Enter OTP → Profile setup
5. Complete 3-step profile (info → ID → selfie)
6. Read and agree to privacy policy
7. Access Home dashboard

### Schedule a Visit
1. Tap "Schedule a Visit" or go to Schedule tab
2. Select facility from dropdown
3. Enter person to visit
4. Describe purpose
5. Pick date and time
6. Submit request → Status: Pending

### Test Visit Approval
1. Go to Home screen
2. Find pending visit card
3. Tap "Test: Approve First Pending Visit"
4. Go to Pass tab → QR code appears

### Returning User
1. Open app → Auto-login to Home dashboard
2. View visits, schedule new ones, or access pass

## Testing Features

### Mock OTP
When you register, the OTP code is logged to the console. Check your terminal or Metro bundler output.

### Test Approval Button
The Home screen includes a test button to approve pending visits (for development purposes).

### Test Data
Mock facilities and contacts are predefined in `services/mockApi.ts`.

## Important Notes

1. **TypeScript Errors**: Some TypeScript errors related to routing paths are expected during development. Expo Router generates types dynamically, and these will resolve once all route files exist.

2. **Camera Permissions**: The app requests camera and photo library permissions for ID upload and selfie capture.

3. **Mock Data**: All API calls use mock services with simulated delays. Replace `services/mockApi.ts` with real API integration when backend is ready.

4. **Storage**: User data persists across app restarts using AsyncStorage and SecureStore.

5. **Dark Mode**: The app supports both light and dark themes automatically.

## Next Steps for Production

1. **Backend Integration**: Replace mock API with real backend endpoints
2. **Push Notifications**: Implement expo-notifications for real-time updates
3. **Error Handling**: Add comprehensive error boundaries and user feedback
4. **Accessibility**: Ensure WCAG compliance for all components
5. **Testing**: Add unit and integration tests
6. **Analytics**: Integrate analytics for user behavior tracking
7. **Security**: Implement proper token refresh and session management

## License

This project is for demonstration purposes.
