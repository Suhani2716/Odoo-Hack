export type RequestStatus = 'new' | 'in-progress' | 'repaired' | 'scrap';

export interface MaintenanceRequest {
  id: string;
  equipmentName: string;
  subject: string;
  assignedTo: {
    name: string;
    avatar: string;
  };
  status: RequestStatus;
  duration: string;
  createdDate: Date;
  dueDate: Date;
  isOverdue: boolean;
  team: string;
  priority: 'low' | 'medium' | 'high';
}

export interface Equipment {
  id: string;
  name: string;
  serialNumber: string;
  department: string;
  location: string;
  assignedTechnician: string;
  openRequests: number;
  status: 'active' | 'scrapped';
  lastMaintenance?: Date;
}

export interface PreventiveMaintenanceTask {
  id: string;
  equipmentId: string;
  equipmentName: string;
  title: string;
  date: Date;
  isOverdue: boolean;
  status: 'upcoming' | 'overdue' | 'completed';
  assignedTo: string;
}
