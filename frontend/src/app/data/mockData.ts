import { MaintenanceRequest, Equipment, PreventiveMaintenanceTask } from '../types';

export const mockRequests: MaintenanceRequest[] = [
  {
    id: '1',
    equipmentName: 'CNC Machine #3',
    subject: 'Hydraulic system leak',
    assignedTo: {
      name: 'John Smith',
      avatar: 'JS'
    },
    status: 'new',
    duration: '2 days',
    createdDate: new Date('2024-12-26'),
    dueDate: new Date('2024-12-28'),
    isOverdue: false,
    team: 'Hydraulics',
    priority: 'high'
  },
  {
    id: '2',
    equipmentName: 'Conveyor Belt A',
    subject: 'Motor replacement needed',
    assignedTo: {
      name: 'Sarah Johnson',
      avatar: 'SJ'
    },
    status: 'in-progress',
    duration: '4 days',
    createdDate: new Date('2024-12-20'),
    dueDate: new Date('2024-12-24'),
    isOverdue: true,
    team: 'Electrical',
    priority: 'high'
  },
  {
    id: '3',
    equipmentName: 'Forklift #12',
    subject: 'Battery maintenance',
    assignedTo: {
      name: 'Mike Chen',
      avatar: 'MC'
    },
    status: 'in-progress',
    duration: '1 day',
    createdDate: new Date('2024-12-25'),
    dueDate: new Date('2024-12-27'),
    isOverdue: false,
    team: 'General',
    priority: 'medium'
  },
  {
    id: '4',
    equipmentName: 'Press Machine #7',
    subject: 'Annual inspection',
    assignedTo: {
      name: 'Lisa Anderson',
      avatar: 'LA'
    },
    status: 'repaired',
    duration: '3 days',
    createdDate: new Date('2024-12-15'),
    dueDate: new Date('2024-12-18'),
    isOverdue: false,
    team: 'Quality',
    priority: 'medium'
  },
  {
    id: '5',
    equipmentName: 'Air Compressor #2',
    subject: 'Pressure regulator failure',
    assignedTo: {
      name: 'David Brown',
      avatar: 'DB'
    },
    status: 'new',
    duration: '2 days',
    createdDate: new Date('2024-12-26'),
    dueDate: new Date('2024-12-29'),
    isOverdue: false,
    team: 'Pneumatics',
    priority: 'high'
  },
  {
    id: '6',
    equipmentName: 'Welding Robot #5',
    subject: 'Arm calibration required',
    assignedTo: {
      name: 'Emily Davis',
      avatar: 'ED'
    },
    status: 'in-progress',
    duration: '2 days',
    createdDate: new Date('2024-12-24'),
    dueDate: new Date('2024-12-27'),
    isOverdue: false,
    team: 'Robotics',
    priority: 'medium'
  },
  {
    id: '7',
    equipmentName: 'Packaging Line B',
    subject: 'Sensor malfunction',
    assignedTo: {
      name: 'Tom Wilson',
      avatar: 'TW'
    },
    status: 'repaired',
    duration: '1 day',
    createdDate: new Date('2024-12-22'),
    dueDate: new Date('2024-12-23'),
    isOverdue: false,
    team: 'Electrical',
    priority: 'low'
  },
  {
    id: '8',
    equipmentName: 'Old Lathe Machine',
    subject: 'Beyond repair - recommended for scrap',
    assignedTo: {
      name: 'John Smith',
      avatar: 'JS'
    },
    status: 'scrap',
    duration: '1 day',
    createdDate: new Date('2024-12-10'),
    dueDate: new Date('2024-12-11'),
    isOverdue: false,
    team: 'General',
    priority: 'low'
  },
  {
    id: '9',
    equipmentName: 'Cooling Tower #1',
    subject: 'Water treatment check',
    assignedTo: {
      name: 'Sarah Johnson',
      avatar: 'SJ'
    },
    status: 'new',
    duration: '1 day',
    createdDate: new Date('2024-12-27'),
    dueDate: new Date('2024-12-28'),
    isOverdue: false,
    team: 'HVAC',
    priority: 'medium'
  },
  {
    id: '10',
    equipmentName: 'Crane #3',
    subject: 'Wire rope inspection overdue',
    assignedTo: {
      name: 'Mike Chen',
      avatar: 'MC'
    },
    status: 'new',
    duration: '3 days',
    createdDate: new Date('2024-12-15'),
    dueDate: new Date('2024-12-20'),
    isOverdue: true,
    team: 'Safety',
    priority: 'high'
  }
];

export const mockEquipment: Equipment[] = [
  {
    id: 'eq1',
    name: 'CNC Machine #3',
    serialNumber: 'CNC-2024-003',
    department: 'Manufacturing',
    location: 'Building A - Floor 2',
    assignedTechnician: 'John Smith',
    openRequests: 1,
    status: 'active',
    lastMaintenance: new Date('2024-11-15')
  },
  {
    id: 'eq2',
    name: 'Conveyor Belt A',
    serialNumber: 'CVB-2023-001',
    department: 'Logistics',
    location: 'Warehouse - Zone 1',
    assignedTechnician: 'Sarah Johnson',
    openRequests: 1,
    status: 'active',
    lastMaintenance: new Date('2024-10-20')
  },
  {
    id: 'eq3',
    name: 'Forklift #12',
    serialNumber: 'FRK-2022-012',
    department: 'Logistics',
    location: 'Warehouse - Zone 2',
    assignedTechnician: 'Mike Chen',
    openRequests: 1,
    status: 'active',
    lastMaintenance: new Date('2024-12-01')
  },
  {
    id: 'eq4',
    name: 'Press Machine #7',
    serialNumber: 'PRS-2021-007',
    department: 'Manufacturing',
    location: 'Building A - Floor 1',
    assignedTechnician: 'Lisa Anderson',
    openRequests: 0,
    status: 'active',
    lastMaintenance: new Date('2024-12-18')
  },
  {
    id: 'eq5',
    name: 'Air Compressor #2',
    serialNumber: 'ACM-2023-002',
    department: 'Utilities',
    location: 'Building B - Basement',
    assignedTechnician: 'David Brown',
    openRequests: 1,
    status: 'active',
    lastMaintenance: new Date('2024-11-30')
  },
  {
    id: 'eq6',
    name: 'Welding Robot #5',
    serialNumber: 'WRB-2024-005',
    department: 'Manufacturing',
    location: 'Building A - Floor 3',
    assignedTechnician: 'Emily Davis',
    openRequests: 1,
    status: 'active',
    lastMaintenance: new Date('2024-12-05')
  },
  {
    id: 'eq7',
    name: 'Packaging Line B',
    serialNumber: 'PKG-2022-002',
    department: 'Packaging',
    location: 'Building C - Floor 1',
    assignedTechnician: 'Tom Wilson',
    openRequests: 0,
    status: 'active',
    lastMaintenance: new Date('2024-12-23')
  },
  {
    id: 'eq8',
    name: 'Old Lathe Machine',
    serialNumber: 'LTH-2015-001',
    department: 'Manufacturing',
    location: 'Building A - Storage',
    assignedTechnician: 'John Smith',
    openRequests: 0,
    status: 'scrapped',
    lastMaintenance: new Date('2024-11-01')
  },
  {
    id: 'eq9',
    name: 'Cooling Tower #1',
    serialNumber: 'CLT-2020-001',
    department: 'HVAC',
    location: 'Rooftop - Building A',
    assignedTechnician: 'Sarah Johnson',
    openRequests: 1,
    status: 'active',
    lastMaintenance: new Date('2024-11-10')
  },
  {
    id: 'eq10',
    name: 'Crane #3',
    serialNumber: 'CRN-2019-003',
    department: 'Logistics',
    location: 'Warehouse - Main Bay',
    assignedTechnician: 'Mike Chen',
    openRequests: 1,
    status: 'active',
    lastMaintenance: new Date('2024-09-15')
  },
  {
    id: 'eq11',
    name: 'Generator #1',
    serialNumber: 'GEN-2021-001',
    department: 'Utilities',
    location: 'Building B - Exterior',
    assignedTechnician: 'David Brown',
    openRequests: 0,
    status: 'active',
    lastMaintenance: new Date('2024-12-10')
  },
  {
    id: 'eq12',
    name: 'Injection Molder #4',
    serialNumber: 'INJ-2023-004',
    department: 'Manufacturing',
    location: 'Building A - Floor 2',
    assignedTechnician: 'Lisa Anderson',
    openRequests: 0,
    status: 'active',
    lastMaintenance: new Date('2024-12-15')
  }
];

export const mockPreventiveMaintenance: PreventiveMaintenanceTask[] = [
  {
    id: 'pm1',
    equipmentId: 'eq1',
    equipmentName: 'CNC Machine #3',
    title: 'Quarterly lubrication service',
    date: new Date('2024-12-28'),
    isOverdue: false,
    status: 'upcoming',
    assignedTo: 'John Smith'
  },
  {
    id: 'pm2',
    equipmentId: 'eq5',
    equipmentName: 'Air Compressor #2',
    title: 'Filter replacement',
    date: new Date('2024-12-29'),
    isOverdue: false,
    status: 'upcoming',
    assignedTo: 'David Brown'
  },
  {
    id: 'pm3',
    equipmentId: 'eq10',
    equipmentName: 'Crane #3',
    title: 'Safety inspection',
    date: new Date('2024-12-20'),
    isOverdue: true,
    status: 'overdue',
    assignedTo: 'Mike Chen'
  },
  {
    id: 'pm4',
    equipmentId: 'eq11',
    equipmentName: 'Generator #1',
    title: 'Monthly load test',
    date: new Date('2024-12-30'),
    isOverdue: false,
    status: 'upcoming',
    assignedTo: 'David Brown'
  },
  {
    id: 'pm5',
    equipmentId: 'eq6',
    equipmentName: 'Welding Robot #5',
    title: 'Calibration check',
    date: new Date('2025-01-05'),
    isOverdue: false,
    status: 'upcoming',
    assignedTo: 'Emily Davis'
  },
  {
    id: 'pm6',
    equipmentId: 'eq9',
    equipmentName: 'Cooling Tower #1',
    title: 'Water quality test',
    date: new Date('2025-01-02'),
    isOverdue: false,
    status: 'upcoming',
    assignedTo: 'Sarah Johnson'
  },
  {
    id: 'pm7',
    equipmentId: 'eq3',
    equipmentName: 'Forklift #12',
    title: 'Annual certification',
    date: new Date('2025-01-10'),
    isOverdue: false,
    status: 'upcoming',
    assignedTo: 'Mike Chen'
  },
  {
    id: 'pm8',
    equipmentId: 'eq12',
    equipmentName: 'Injection Molder #4',
    title: 'Temperature sensor calibration',
    date: new Date('2024-12-31'),
    isOverdue: false,
    status: 'upcoming',
    assignedTo: 'Lisa Anderson'
  }
];
