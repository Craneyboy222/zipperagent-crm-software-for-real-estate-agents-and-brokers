/* TypeScript types */
export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'realtor' | 'client';
}

export interface Property {
  id: number;
  address: string;
  price: number;
  realtor_id: number;
  status: 'available' | 'sold' | 'pending';
}

export interface Lead {
  id: number;
  name: string;
  contact_info: string;
  property_id: number;
  status: 'new' | 'contacted' | 'converted';
}

export interface Campaign {
  id: number;
  name: string;
  type: 'email' | 'sms';
  status: 'active' | 'inactive';
  user_id: number;
}

export interface Newsletter {
  id: number;
  title: string;
  content: string;
  sent_date: Date;
  user_id: number;
}

export interface Demo {
  id: number;
  user_id: number;
  demo_date: Date;
  status: 'scheduled' | 'completed';
}

export interface IDXSettings {
  id: number;
  user_id: number;
  api_key: string;
  preferences: string;
}