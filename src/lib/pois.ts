import { Music, Utensils, HeartPulse, Beer, DoorOpen, PersonStanding, Crown, Camera, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type POICategory = 'Stage' | 'Bar' | 'Restroom' | 'Entrance' | 'VIP' | 'First Aid' | 'Food' | 'Partner Booth' | 'Photo Spot';

export type POI = {
  id: string;
  name: string;
  category: POICategory;
  description: string;
  position: { top: string; left: string };
  hours: string;
  attendance: 'Low' | 'Med' | 'High';
  icon: LucideIcon;
  iconColor: string;
  imageId?: string;
};

export const pois: POI[] = [
    { 
        id: 'main-stage', 
        name: 'Main Stage', 
        category: 'Stage', 
        description: 'The heart of Synergy Fest! Catch all the headliners here.', 
        position: { top: '35%', left: '50%' }, 
        icon: Music, 
        iconColor: 'text-purple-500', 
        imageId: 'poi-main-stage',
        hours: '12 PM - 2 AM',
        attendance: 'High',
    },
    { 
        id: 'food-court', 
        name: 'Food Court', 
        category: 'Food', 
        description: 'Grab a bite from a variety of delicious food trucks.', 
        position: { top: '60%', left: '25%' }, 
        icon: Utensils, 
        iconColor: 'text-orange-500',
        hours: '11 AM - 1 AM',
        attendance: 'Med',
    },
    { 
        id: 'info-booth', 
        name: 'Info & First Aid', 
        category: 'First Aid', 
        description: 'Lost? Have a question? Our friendly staff and medics are here to help.', 
        position: { top: '75%', left: '70%' }, 
        icon: HeartPulse, 
        iconColor: 'text-red-500',
        hours: '24/7',
        attendance: 'Low',
    },
    {
        id: 'oasis-bar',
        name: 'Oasis Bar',
        category: 'Bar',
        description: 'Quench your thirst with our signature cocktails and craft beers.',
        position: { top: '40%', left: '80%' },
        icon: Beer,
        iconColor: 'text-yellow-500',
        imageId: 'poi-bar',
        hours: '2 PM - 2 AM',
        attendance: 'High',
    },
    {
        id: 'main-entrance',
        name: 'Main Entrance',
        category: 'Entrance',
        description: 'Welcome to Synergy Fest! Your adventure starts here.',
        position: { top: '90%', left: '50%' },
        icon: DoorOpen,
        iconColor: 'text-green-500',
        hours: '24/7',
        attendance: 'Med',
    },
    {
        id: 'restrooms-1',
        name: 'Restrooms',
        category: 'Restroom',
        description: 'Primary restroom facilities. Kept clean for your comfort.',
        position: { top: '62%', left: '15%' },
        icon: PersonStanding,
        iconColor: 'text-blue-500',
        hours: '24/7',
        attendance: 'Med',
    },
    {
        id: 'vip-lounge',
        name: 'VIP Lounge',
        category: 'VIP',
        description: 'Exclusive access for VIP ticket holders. Chill out in style.',
        position: { top: '20%', left: '30%' },
        icon: Crown,
        iconColor: 'text-cyan-500',
        imageId: 'poi-vip',
        hours: '12 PM - 2 AM',
        attendance: 'Low',
    },
    {
        id: 'photo-op',
        name: 'Photo Spot',
        category: 'Photo Spot',
        description: 'The perfect backdrop for your festival photos. Tag us!',
        position: { top: '55%', left: '85%' },
        icon: Camera,
        iconColor: 'text-pink-500',
        imageId: 'poi-photo-spot',
        hours: '24/7',
        attendance: 'Med',
    },
     {
        id: 'partner-booth',
        name: 'Aura Collective',
        category: 'Partner Booth',
        description: 'Check out the latest from our partner, Aura Collective.',
        position: { top: '70%', left: '40%' },
        icon: Store,
        iconColor: 'text-indigo-500',
        hours: '10 AM - 8 PM',
        attendance: 'Low',
    },
];
