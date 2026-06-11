/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Space {
  id: string;
  name: string;
  type: 'hot-desk' | 'dedicated-desk' | 'private-cabin' | 'private-office' | 'meeting-room' | 'vip';
  capacity: number;
  pricePerDay?: number;
  pricePerHour?: number;
  pricePerMonth?: number;
  amenities: string[];
  description: string;
  imageLabel: string;
  imageUrl?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  isPopular?: boolean;
  includedHours?: string;
  accessHours: string;
  credits: string;
  guestPolicy: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Productivity' | 'Community' | 'Startup Tips' | 'CoStation News';
  date: string;
  author: string;
  imageUrl?: string;
}

export interface Booking {
  id: string;
  spaceName: string;
  date: string;
  timeSlot?: string;
  duration: string;
  amount: number;
  status: 'upcoming' | 'past' | 'cancelled';
}
