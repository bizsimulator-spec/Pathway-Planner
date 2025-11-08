// FIX: Import React to use React.ReactNode type.
import React from 'react';

export enum Role {
  SERVICE_USER = 'Service User',
  SUPPORT_CIRCLE = 'Support Circle',
  AGENCY_ADMIN = 'Agency Admin',
  LOCAL_AUTHORITY = 'Local Authority'
}

export enum PathwayCategory {
  EMPLOYMENT = 'Employment',
  INDEPENDENT_LIVING = 'Independent Living',
  COMMUNITY_INCLUSION = 'Community Inclusion',
  HEALTH = 'Health'
}

export enum MilestoneStatus {
  COMPLETED = 'Completed',
  IN_PROGRESS = 'In Progress',
  PENDING = 'Pending'
}

export interface User {
  id: string;
  name: string;
  role: Role;
  avatar: string;
  phone?: string;
  managedUserIds?: string[];
  accessibilityPrefs?: {
    textSize: 'standard' | 'large';
  };
}

export interface Milestone {
  id: string;
  title: string;
  status: MilestoneStatus;
  proof?: {
    type: 'photo' | 'note';
    content: string;
  };
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  category: PathwayCategory;
  milestones: Milestone[];
  notes?: string;
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
}
