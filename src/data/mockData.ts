/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Space, MembershipPlan, BlogPost, Booking } from '../types';

export const SPACES: Space[] = [
  {
    id: '1',
    name: 'Open Desk (Hot Desk)',
    type: 'hot-desk',
    capacity: 1,
    pricePerDay: 500,
    pricePerMonth: 8000,
    amenities: ['High-speed WiFi', 'Coffee/Tea', 'Power Outlet'],
    description: 'Perfect for freelancers needing a professional workspace for a day.',
    imageLabel: 'Hot Desk',
    imageUrl: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?w=800&q=80'
  },
  {
    id: '2',
    name: 'Dedicated Desk',
    type: 'dedicated-desk',
    capacity: 1,
    pricePerMonth: 12000,
    amenities: ['Ergonomic Chair', 'Personal Locker', 'Business Address'],
    description: 'Your own desk in a shared space, reserved just for you.',
    imageLabel: 'Dedicated Desk',
    imageUrl: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80'
  },
  {
    id: '3',
    name: 'Private Cabin (1 Person)',
    type: 'private-cabin',
    capacity: 1,
    pricePerMonth: 18000,
    amenities: ['Soundproof', 'Air Conditioned', 'Whiteboard'],
    description: 'A private sanctuary for deep focus.',
    imageLabel: 'Private Cabin 1',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80'
  },
  {
    id: '4',
    name: 'Private Cabin (2 Persons)',
    type: 'private-cabin',
    capacity: 2,
    pricePerMonth: 32000,
    amenities: ['Soundproof', 'Shared Desk', 'Storage'],
    description: 'Ideal for small startups or dynamic duos.',
    imageLabel: 'Private Cabin 2',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80'
  },
  {
    id: '5',
    name: 'Private Cabin (3 Persons)',
    type: 'private-cabin',
    capacity: 3,
    pricePerMonth: 45000,
    amenities: ['Soundproof', 'Collaborative Space', 'Fast WiFi'],
    description: 'Perfect for small project teams.',
    imageLabel: 'Private Cabin 3',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80'
  },
  {
    id: '6',
    name: 'Private Cabin (4 Persons)',
    type: 'private-cabin',
    capacity: 4,
    pricePerMonth: 58000,
    amenities: ['Windows', 'Private Entrance', 'Storage'],
    description: 'A dedicated office for your core team.',
    imageLabel: 'Private Cabin 4',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80'
  },
  {
    id: '7',
    name: 'Private Cabin (6 Persons)',
    type: 'private-cabin',
    capacity: 6,
    pricePerMonth: 85000,
    amenities: ['Lounge Access', 'Priority Booking', 'Dedicated Storage'],
    description: 'Spacious cabin for growing teams.',
    imageLabel: 'Private Cabin 6',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80'
  },
  {
    id: '8',
    name: 'Private Office (12 Persons)',
    type: 'private-office',
    capacity: 12,
    pricePerMonth: 150000,
    amenities: ['Customized Layout', 'Projector Ready', 'Full Privacy'],
    description: 'A full-scale office solution for established enterprises.',
    imageLabel: 'Private Office 12',
    imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80'
  },
  {
    id: '9',
    name: 'Private Office (20 Persons)',
    type: 'private-office',
    capacity: 20,
    pricePerMonth: 250000,
    amenities: ['Corner Office', 'En-suite Kitchenette', 'Meeting Area'],
    description: 'Premium space for large operations.',
    imageLabel: 'Private Office 20',
    imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80'
  },
  {
    id: '10',
    name: 'Private Office (24 Persons)',
    type: 'private-office',
    capacity: 24,
    pricePerMonth: 300000,
    amenities: ['Full Floor', 'Unrivaled Views', 'Advanced Security'],
    description: 'The ultimate corporate workspace at Mirpur Metro.',
    imageLabel: 'Private Office 24',
    imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80'
  },
  {
    id: '11',
    name: 'VIP Executive Cabin',
    type: 'vip',
    capacity: 1,
    pricePerMonth: 25000,
    amenities: ['Leather Chair', 'Mini Fridge', 'Direct Access'],
    description: 'Luxury office for executives and leaders.',
    imageLabel: 'VIP Cabin',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80'
  },
  {
    id: '12',
    name: 'Conference Room (15 Persons)',
    type: 'meeting-room',
    capacity: 15,
    pricePerHour: 1500,
    amenities: ['4K Screen', 'Video Conferencing', 'Catering Available'],
    description: 'Professional space for large presentations and workshops.',
    imageLabel: 'Conference Room',
    imageUrl: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=800&q=80'
  },
  {
    id: '13',
    name: 'Meeting Room (7 Persons)',
    type: 'meeting-room',
    capacity: 7,
    pricePerHour: 800,
    amenities: ['Whiteboard', 'Fast WiFi', 'Quiet Zone'],
    description: 'Compact room for effective team huddles.',
    imageLabel: 'Meeting Room',
    imageUrl: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80'
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'm1',
    name: 'Day Pass',
    priceMonthly: 500,
    priceYearly: 5000,
    features: ['1 Day Access', '9 AM - 8 PM', 'Fast WiFi', 'Free Coffee'],
    accessHours: '9 AM - 8 PM',
    credits: 'None',
    guestPolicy: 'No Guests'
  },
  {
    id: 'm2',
    name: 'Weekly Pass',
    priceMonthly: 2500,
    priceYearly: 24000,
    features: ['7 Consecutive Days', '9 AM - 8 PM', 'Locker Access', 'Resource Discounts'],
    accessHours: '9 AM - 8 PM',
    credits: '2 Hours MR Credits',
    guestPolicy: 'No Guests'
  },
  {
    id: 'm3',
    name: 'Monthly Member',
    priceMonthly: 12000,
    priceYearly: 120000,
    features: ['24/7 Access', 'Dedicated Desk', 'Business Address', '8 Hours MR Credits'],
    isPopular: true,
    accessHours: '24/7 Access',
    credits: '8 Hours MR Credits',
    guestPolicy: '2 Guests/Week'
  },
  {
    id: 'm4',
    name: 'Team Membership',
    priceMonthly: 45000,
    priceYearly: 480000,
    features: ['4+ Members', 'Private Area', 'Unlimited Printing', 'Priority Support'],
    accessHours: '24/7 Access',
    credits: '20 Hours MR Credits',
    guestPolicy: 'Unlimited Guests'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    slug: 'cowork-near-mirpur-metro',
    title: 'Why Cowork Near Mirpur Metro?',
    excerpt: 'Save hours of commuting and stay connected with the best transit in Dhaka.',
    content: 'Discover why thousands are switching to workspaces that are just a minute walk from the Metro station in Mirpur...',
    category: 'CoStation News',
    date: 'June 5, 2026',
    author: 'Karim Ahmed',
    imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80'
  },
  {
    id: 'b2',
    slug: 'remote-worker-tips-dhaka',
    title: '5 Tips for Remote Workers in Dhaka',
    excerpt: 'Navigate power cuts, traffic, and noise while staying hyper-productive.',
    content: 'Productivity in Dhaka can be challenging. Here are our top tips for staying focused in the heart of the city...',
    category: 'Productivity',
    date: 'May 28, 2026',
    author: 'Sarah Khan',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80'
  },
  {
    id: 'b3',
    slug: 'startups-save-cost-with-coworking',
    title: 'How Startups Save Cost with Coworking',
    excerpt: 'Why renting a traditional office is hold you back and how shared spaces help you scale.',
    content: 'Traditional leases can kill a startup. Coworking offers the flexibility needed to pivot and grow fast...',
    category: 'Startup Tips',
    date: 'May 12, 2026',
    author: 'Rahat Islam',
    imageUrl: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80'
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'bk1',
    spaceName: 'Dedicated Desk #42',
    date: '2026-06-15',
    duration: '1 Month',
    amount: 12000,
    status: 'upcoming'
  },
  {
    id: 'bk2',
    spaceName: 'Meeting Room (7 Persons)',
    date: '2026-06-12',
    timeSlot: '2 PM - 4 PM',
    duration: '2 Hours',
    amount: 1600,
    status: 'upcoming'
  },
  {
    id: 'bk3',
    spaceName: 'Open Desk',
    date: '2026-06-01',
    duration: '1 Day',
    amount: 500,
    status: 'past'
  }
];
