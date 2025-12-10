export enum UserRole {
  USER = 'User',
  CREATOR = 'Creator',
}

export enum AccountStatus {
  ACTIVE = 'Active',
  PENDING = 'Pending Validation',
  SUSPENDED = 'Suspended',
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  status: AccountStatus;
  joinedDate: string;
  subscriptions?: number;
  publications?: number;
  revenue?: number;
}

export interface Post {
  id: string;
  creator: Pick<User, 'id' | 'name' | 'avatar'>;
  title: string;
  excerpt: string;
  publishedDate: string;
  status: 'Approved' | 'Pending';
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  features: string[];
}

export interface Transaction {
  id: string;
  user: Pick<User, 'name' | 'avatar'>;
  plan: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Failed' | 'Pending';
}

export interface AdCampaign {
    id: string;
    sponsor: string;
    status: 'Active' | 'Paused' | 'Ended';
    startDate: string;
    endDate: string;
    budget: number;
    performance: string;
}

export type ViewType = 'dashboard' | 'users' | 'content' | 'subscriptions' | 'featuring' | 'advertising' | 'analytics' | 'settings';
