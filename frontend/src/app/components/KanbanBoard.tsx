import { useEffect, useRef, useState } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Clock, GripVertical, CircleAlert } from 'lucide-react';
import { MaintenanceRequest, RequestStatus } from '../types';

const ItemType = 'MAINTENANCE_CARD';

interface DragItem {
  id: number;
  status: RequestStatus;
}

/* ================= CARD ================= */
function KanbanCard({
  request,
}: {
  request: MaintenanceRequest;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemType,
    item: { id: request.id, status: request.status },
    collect: monitor => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  drag(ref);

  const isOverdue =
    Date.now() - new Date(request.created_at).getTime() >
      48 * 60 * 60 * 1000 &&
    request.status !== 'repaired' &&
    request.status !== 'scrap';

  const statusColor = {
    new: 'border-l-4 border-l-blue-500 bg-blue-50',
    in_progress: 'border-l-4 border-l-amber-500 bg-amber-50',
    repaired: 'border-l-4 border-l-green-500 bg-green-50',
    scrap: 'border-l-4 border-l-red-500 bg-red-50',
  }[request.status];

  return (
    <div
      ref={ref}
      className={`bg-white rounded-lg p-4 shadow-sm cursor-move transition-all hover:shadow-md
        ${statusColor} ${isDragging ? 'opacity-50 scale-95' : ''}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <GripVertical className="w-4 h-4 text-slate-400" />
        {isOverdue && (
          <div className="flex items-center gap-1 text-red-600">
            <CircleAlert className="w-4 h-4" />
            <span className="text-xs font-medium">OVERDUE</span>
          </div>
        )}
      </div>

      {/* Subject */}
      <h4 className="font-semibold text-slate-900 mb-2">
        {request.subject}
      </h4>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-200">
        <span className="text-sm text-slate-600">
          Team #{request.team_id}
        </span>
        <div className="flex items-center gap-1 text-slate-600">
          <Clock className="w-4 h-4" />
          <span className="text-sm">—</span>
        </div>
      </div>
    </div>
  );
}

/* ================= COLUMN ================= */
function KanbanColumn({
  title,
  status,
  requests,
  onMove,
  color,
}: {
  title: string;
  status: RequestStatus;
  requests: MaintenanceRequest[];
  onMove: (id: number, newStatus: RequestStatus) => void;
  color: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemType,
    drop: (item: DragItem) => {
      if (item.status !== status) {
        onMove(item.id, status);
      }
    },
    collect: monitor => ({
      isOver: monitor.isOver(),
    }),
  }));

  drop(ref);

  return (
    <div className="flex-1 min-w-[280px] md:min-w-[300px]">
      <div className={`rounded-t-lg p-4 ${color}`}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white">{title}</h3>
          <span className="bg-white bg-opacity-30 text-white px-3 py-1 rounded-full text-sm">
            {requests.length}
          </span>
        </div>
      </div>

      <div
        ref={ref}
        className={`bg-slate-100 p-4 min-h-[500px] rounded-b-lg transition-colors
          ${isOver ? 'bg-slate-200 ring-2 ring-slate-400' : ''}`}
      >
        <div className="space-y-3">
          {requests.map(req => (
            <KanbanCard key={req.id} request={req} />
          ))}
          {requests.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              No requests
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= BOARD ================= */
export function KanbanBoard() {
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);

  useEffect(() => {
    fetch('http://localhost:3000/maintenance')
      .then(res => res.json())
      .then(setRequests);
  }, []);

  const handleMove = async (id: number, newStatus: RequestStatus) => {
    await fetch(`http://localhost:3000/maintenance/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });

    setRequests(prev =>
      prev.map(req =>
        req.id === id ? { ...req, status: newStatus } : req
      )
    );
  };

  const columns: {
  title: string;
  status: RequestStatus;
  color: string;
}[] = [
  { title: 'New', status: 'new', color: 'bg-blue-600' },
  { title: 'In Progress', status: 'in_progress', color: 'bg-amber-600' },
  { title: 'Repaired', status: 'repaired', color: 'bg-green-600' },
  { title: 'Scrap', status: 'scrap', color: 'bg-red-600' },
];

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="p-4 md:p-8">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            Kanban Board
          </h1>
          <p className="text-slate-600 mt-1">
            Drag and drop cards to update request status
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map(col => (
            <KanbanColumn
              key={col.status}
              title={col.title}
              status={col.status}
              requests={requests.filter(r => r.status === col.status)}
              onMove={handleMove}
              color={col.color}
            />
          ))}
        </div>
      </div>
    </DndProvider>
  );
}
