import { Customer, ServiceCall, Technician, InventoryItem } from '@/lib/types';

export const mockCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'John Doe',
    companyName: 'TechCorp Solutions',
    email: 'john@techcorp.com',
    phone: '+1 234 567 8900',
    address: '123 Enterprise Way, Silicon Valley',
    type: 'Corporate',
    contractStatus: 'Active',
  },
  {
    id: 'cust-2',
    name: 'Jane Smith',
    companyName: 'Lumina Creative',
    email: 'jane@lumina.com',
    phone: '+1 987 654 3210',
    address: '456 Design Blvd, New York',
    type: 'Corporate',
    contractStatus: 'Active',
  }
];

export const mockTechnicians: Technician[] = [
  {
    id: 'tech-001',
    name: 'Alice Smith',
    email: 'alice@questflow.com',
    phone: '+1 111 222 3333',
    skills: ['HP LaserJet', 'Epson Inkjet', 'Networking'],
    currentLocation: 'Downtown, Anytown',
    workload: 2,
  },
  {
    id: 'tech-002',
    name: 'Bob Johnson',
    email: 'bob@questflow.com',
    phone: '+1 444 555 6666',
    skills: ['Epson Inkjet', 'Brother All-in-One'],
    currentLocation: 'Suburbs, Anytown',
    workload: 4,
  },
  {
    id: 'tech-003',
    name: 'Charlie Brown',
    email: 'charlie@questflow.com',
    phone: '+1 777 888 9999',
    skills: ['HP LaserJet', 'Canon Photo Printer'],
    currentLocation: 'Midtown, Anytown',
    workload: 0,
  }
];

export const mockCalls: ServiceCall[] = [
  {
    id: 'call-1',
    callNumber: 'CALL-2024-001',
    customerId: 'cust-1',
    machineId: 'printer-1',
    problemDescription: 'Ghosting effect on all printouts. Tried cleaning cycles with no success.',
    priority: 'High',
    status: 'Assigned',
    assignedTechnicianId: 'tech-001',
    createdAt: '2024-03-20T10:00:00Z',
    dueDate: '2024-03-21T10:00:00Z',
    category: 'Repair',
  },
  {
    id: 'call-2',
    callNumber: 'CALL-2024-002',
    customerId: 'cust-2',
    machineId: 'printer-2',
    problemDescription: 'Paper jam in Tray 2. Cannot clear standard way.',
    priority: 'Medium',
    status: 'Travelling',
    assignedTechnicianId: 'tech-002',
    createdAt: '2024-03-20T11:30:00Z',
    dueDate: '2024-03-21T11:30:00Z',
    category: 'Maintenance',
  }
];

export const mockInventory: InventoryItem[] = [
  {
    id: 'inv-1',
    partName: 'Fuser Unit HP M402',
    partNumber: 'RM2-5399',
    stockLevel: 5,
    minThreshold: 10,
    unitPrice: 120,
  },
  {
    id: 'inv-2',
    partName: 'Pick-up Roller Tray 2',
    partNumber: 'RL2-0656',
    stockLevel: 45,
    minThreshold: 20,
    unitPrice: 15,
  }
];