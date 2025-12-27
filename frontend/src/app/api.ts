const API_BASE = "http://localhost:3000";

// Equipment
export async function getEquipment() {
  const res = await fetch(`${API_BASE}/equipment`);
  return res.json();
}

// All maintenance requests
export async function getMaintenanceRequests() {
  const res = await fetch(`${API_BASE}/maintenance`);
  return res.json();
}

// Create corrective or preventive request
export async function createMaintenanceRequest(data: {
  subject: string;
  type: "corrective" | "preventive";
  equipment_id: number;
}) {
  const res = await fetch(`${API_BASE}/maintenance`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

// Update status (Kanban)
export async function updateRequestStatus(
  id: number,
  status: "corrective" | "preventive" | "in_progress" | "repaired" | "scrap",
  duration?: number
) {
  const res = await fetch(`${API_BASE}/maintenance/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status, duration }),
  });
  return res.json();
}

// Preventive calendar
export async function getPreventiveRequests() {
  const res = await fetch(`${API_BASE}/maintenance/calendar`);
  return res.json();
}
