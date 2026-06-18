export type UserRole = 'Admin' | 'Coordinator' | 'Technician' | 'Manager';

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type CallStatus = 
  | 'Assigned' 
  | 'Accepted' 
  | 'Travelling' 
  | 'On Site' 
  | 'Diagnosis Complete' 
  | 'Waiting Approval' 
  | 'Repair In Progress' 
  | 'Completed'
  | 'Closed';

export interface Customer {
  id: string;
  name: string;
  companyName: string;
  email: string;
  phone: string;
  address: string;
  type: 'Corporate' | 'Retail' | 'Government';
  contractStatus: 'Active' | 'Expired' | 'None';
}

export interface Printer {
  id: string;
  brand: string;
  model: string;
  serialNumber: string;
  customerId: string;
}

export interface ServiceCall {
  id: string;
  callNumber: string;
  customerId: string;
  machineId: string;
  problemDescription: string;
  priority: PriorityLevel;
  status: CallStatus;
  assignedTechnicianId?: string;
  createdAt: string;
  dueDate: string;
  category: string;
}

export interface Technician {
  id: string;
  name: string;
  email: string;
  phone: string;
  skills: string[];
  currentLocation: string;
  workload: number;
}

export interface Quotation {
  id: string;
  callId: string;
  technicianId: string;
  items: QuotationItem[];
  totalAmount: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  comments?: string;
  createdAt: string;
}

export interface QuotationItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InventoryItem {
  id: string;
  partName: string;
  partNumber: string;
  stockLevel: number;
  minThreshold: number;
  unitPrice: number;
}