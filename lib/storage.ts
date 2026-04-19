import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { UserProfile, Visit, EBurolRequest } from '@/types';

const AUTH_TOKEN_KEY = 'auth_token';
const USER_PROFILE_KEY = 'user_profile';
const VISITS_KEY = 'visits';
const EBUROL_REQUESTS_KEY = 'eburol_requests';

export async function saveAuthToken(token: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(AUTH_TOKEN_KEY, token);
  } catch (error) {
    console.error('Error saving auth token:', error);
    throw error;
  }
}

export async function getAuthToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(AUTH_TOKEN_KEY);
  } catch (error) {
    console.error('Error getting auth token:', error);
    return null;
  }
}

export async function saveUserProfile(user: UserProfile): Promise<void> {
  try {
    await AsyncStorage.setItem(USER_PROFILE_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Error saving user profile:', error);
    throw error;
  }
}

export async function getUserProfile(): Promise<UserProfile | null> {
  try {
    const data = await AsyncStorage.getItem(USER_PROFILE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
}

export async function saveVisits(visits: Visit[]): Promise<void> {
  try {
    await AsyncStorage.setItem(VISITS_KEY, JSON.stringify(visits));
  } catch (error) {
    console.error('Error saving visits:', error);
    throw error;
  }
}

export async function getVisits(): Promise<Visit[]> {
  try {
    const data = await AsyncStorage.getItem(VISITS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting visits:', error);
    return [];
  }
}

export async function clearSession(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
    await AsyncStorage.multiRemove([USER_PROFILE_KEY, VISITS_KEY, EBUROL_REQUESTS_KEY]);
  } catch (error) {
    console.error('Error clearing session:', error);
    throw error;
  }
}

export async function saveEBurolRequests(requests: EBurolRequest[]): Promise<void> {
  try {
    await AsyncStorage.setItem(EBUROL_REQUESTS_KEY, JSON.stringify(requests));
  } catch (error) {
    console.error('Error saving e-Burol requests:', error);
    throw error;
  }
}

export async function getEBurolRequests(): Promise<EBurolRequest[]> {
  try {
    const data = await AsyncStorage.getItem(EBUROL_REQUESTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting e-Burol requests:', error);
    return [];
  }
}
