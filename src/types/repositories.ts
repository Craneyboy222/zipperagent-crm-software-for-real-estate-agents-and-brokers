import { User, Property, Lead, Campaign, Newsletter, Demo, IDXSetting } from './models';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(user: User): Promise<User>;
  update(id: number, user: Partial<User>): Promise<void>;
  delete(id: number): Promise<void>;
}

export interface PropertyRepository {
  findById(id: number): Promise<Property | null>;
  findAll(): Promise<Property[]>;
  create(property: Property): Promise<Property>;
  update(id: number, property: Partial<Property>): Promise<void>;
  delete(id: number): Promise<void>;
}

export interface LeadRepository {
  findById(id: number): Promise<Lead | null>;
  findAll(): Promise<Lead[]>;
  create(lead: Lead): Promise<Lead>;
  update(id: number, lead: Partial<Lead>): Promise<void>;
  delete(id: number): Promise<void>;
}

// Add similar repositories for Campaign, Newsletter, Demo, and IDXSetting