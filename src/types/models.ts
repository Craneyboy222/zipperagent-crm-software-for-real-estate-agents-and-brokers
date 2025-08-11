export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface Property {
  id: number;
  address: string;
  price: number;
  realtor_id: number;
  status: string;
}

export interface Lead {
  id: number;
  name: string;
  contact_info: string;
  property_id: number;
  status: string;
}

export interface Campaign {
  id: number;
  name: string;
  type: string;
  status: string;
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
  status: string;
}

export interface IDXSetting {
  id: number;
  user_id: number;
  api_key: string;
  preferences: string;
}