/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Spaces } from './pages/Spaces';
import { Memberships } from './pages/Memberships';
import { MeetingRooms } from './pages/MeetingRooms';
import { VirtualOffice } from './pages/VirtualOffice';
import { Locations } from './pages/Locations';
import { About } from './pages/About';
import { Blog } from './pages/Blog';
import { BlogPostDetail } from './pages/BlogPostDetail';
import { BookTour } from './pages/BookTour';
import { Checkout } from './pages/Checkout';
import { Confirmation } from './pages/Confirmation';
import { Dashboard } from './pages/Dashboard';
import { Bookings } from './pages/Bookings';
import { Settings } from './pages/Settings';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { Terms } from './pages/Terms';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "spaces", element: <Spaces /> },
      { path: "memberships", element: <Memberships /> },
      { path: "meeting-rooms", element: <MeetingRooms /> },
      { path: "virtual-office", element: <VirtualOffice /> },
      { path: "locations", element: <Locations /> },
      { path: "about", element: <About /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:slug", element: <BlogPostDetail /> },
      { path: "book-a-tour", element: <BookTour /> },
      { path: "checkout", element: <Checkout /> },
      { path: "confirmation", element: <Confirmation /> },
      { path: "contact", element: <Contact /> },
      { path: "privacy-policy", element: <PrivacyPolicy /> },
      { path: "terms", element: <Terms /> },
      {
        path: "account",
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },
          { path: "dashboard", element: <Dashboard /> },
          { path: "bookings", element: <Bookings /> },
          { path: "settings", element: <Settings /> },
        ],
      },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

