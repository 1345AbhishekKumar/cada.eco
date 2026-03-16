import React from 'react';
import { NavItem, Hotspot } from './types';

export const NAV_LINKS: NavItem[] = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Map', href: '#/map' },
  { label: 'Dashboard', href: '#/dashboard' },
  { label: 'Partners', href: '#partners' },
];

export const MOCK_HOTSPOTS: Hotspot[] = [
  { id: '1', lat: 34.0522, lng: -118.2437, severity: 'high', type: 'Plastic Waste', description: 'Large pile of plastic bottles near the river bank.', imageUrl: 'https://images.unsplash.com/photo-1611284602922-38379c6563d7?auto=format&fit=crop&w=400&q=80' },
  { id: '2', lat: 34.0622, lng: -118.2537, severity: 'medium', type: 'Construction Debris', description: 'Leftover bricks and cement bags.', imageUrl: 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?auto=format&fit=crop&w=400&q=80' },
  { id: '3', lat: 34.0422, lng: -118.2337, severity: 'low', type: 'Litter', description: 'Scattered papers in the park.', imageUrl: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=400&q=80' },
];

export const IMAGES = {
  HERO_VOLUNTEER: "https://images.unsplash.com/photo-1591857177580-dc82b9e4e10c?auto=format&fit=crop&w=1600&q=80",
  PARTNER_CITY: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
  FEATURE_1: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80",
  FEATURE_2: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
};
