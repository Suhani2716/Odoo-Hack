import { useState } from 'react';
import { CircleAlert, Clock } from 'lucide-react';
import { PreventiveMaintenanceTask } from '../types';
import { mockPreventiveMaintenance } from '../data/mockData';

export function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);

  const tasks: PreventiveMaintenanceTask[] = mockPreventiveMaintenance;

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    return {
      daysInMonth: lastDay.getDate(),
      startingDayOfWeek: firstDay.getDay(),
      year,
      month
    };
  };

  const { daysInMonth, startingDayOfWeek, year, month } =
    getDaysInMonth(currentDate);

  const getTasksForDate = (date: Date) => {
    return tasks.filter(task =>
      new Date(task.date).toDateString() === date.toDateString()
    );
  };

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleDateClick = (day: number) => {
    setSelectedDate(new Date(year, month, day));
    setShowNewTaskModal(true);
  };

  const monthNames = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];

  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-2">Maintenance Calendar</h1>
      <p className="text-slate-600 mb-6">
        Schedule and track preventive maintenance
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">
              {monthNames[month]} {year}
            </h2>
            <div className="flex gap-2">
              <button onClick={previousMonth} className="btn-secondary">Prev</button>
              <button onClick={nextMonth} className="btn-secondary">Next</button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-2">
            {dayNames.map(day => (
              <div key={day} className="text-center font-semibold text-sm">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: startingDayOfWeek }).map((_, i) => (
              <div key={i} />
            ))}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const date = new Date(year, month, day);
              const dailyTasks = getTasksForDate(date);
              const hasOverdue = dailyTasks.some(t => t.is_overdue);

              return (
                <button
                  key={day}
                  onClick={() => handleDateClick(day)}
                  className={`p-2 rounded-lg border h-24 text-left hover:shadow
                    ${hasOverdue ? 'bg-red-50 border-red-300' : 'bg-slate-50'}
                  `}
                >
                  <div className="font-semibold">{day}</div>
                  {dailyTasks.slice(0, 2).map(task => (
                    <div
                      key={task.id}
                      className={`text-xs mt-1 px-1 rounded
                        ${task.is_overdue ? 'bg-red-600 text-white' : 'bg-green-600 text-white'}
                      `}
                    >
                      {task.equipment_name}
                    </div>
                  ))}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className="bg-white rounded-xl p-6 border">
          <h3 className="font-semibold mb-4">Upcoming Tasks</h3>

          <div className="space-y-3 max-h-[500px] overflow-y-auto">
            {tasks
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .map(task => (
                <div
                  key={task.id}
                  className={`p-3 rounded-lg border-l-4
                    ${task.is_overdue ? 'border-red-500 bg-red-50' : 'border-green-500 bg-green-50'}
                  `}
                >
                  <div className="flex justify-between">
                    <h4 className="font-medium">{task.equipment_name}</h4>
                    {task.is_overdue && <CircleAlert className="text-red-600 w-4 h-4" />}
                  </div>
                  <p className="text-sm text-slate-600">{task.title}</p>
                  <div className="flex items-center gap-1 text-xs mt-1">
                    <Clock className="w-3 h-3" />
                    {new Date(task.date).toLocaleDateString()}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showNewTaskModal && selectedDate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Schedule Maintenance</h3>
            <p className="mb-4">
              Date: <strong>{selectedDate.toDateString()}</strong>
            </p>

            <button
              onClick={() => setShowNewTaskModal(false)}
              className="w-full bg-blue-600 text-white py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
