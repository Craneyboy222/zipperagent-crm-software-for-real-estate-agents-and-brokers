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

// Add other interfaces for Leads, Campaigns, etc.