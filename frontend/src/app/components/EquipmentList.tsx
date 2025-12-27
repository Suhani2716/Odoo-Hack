import { useEffect, useState } from 'react';
import { Search, MapPin, User } from 'lucide-react';
import { Equipment } from '../types';

export function EquipmentList() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');

  /* ================= FETCH REAL DATA ================= */
  useEffect(() => {
    fetch('http://localhost:3000/equipment')
      .then(res => res.json())
      .then(data => {
        setEquipment(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch equipment:', err);
        setLoading(false);
      });
  }, []);

  /* ================= FILTER LOGIC ================= */
  const departments = [
    'all',
    ...new Set(equipment.map(eq => eq.department))
  ];

  const filteredEquipment = equipment.filter(eq => {
    const matchesSearch =
      eq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.serial_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDepartment =
      filterDepartment === 'all' || eq.department === filterDepartment;

    return matchesSearch && matchesDepartment;
  });

  if (loading) {
    return <div className="p-8 text-slate-600">Loading equipment...</div>;
  }

  /* ================= UI ================= */
  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
          Equipment List
        </h1>
        <p className="text-slate-600 mt-1">
          Manage and monitor all equipment
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 md:p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search equipment, serial number, location..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Department */}
          <select
            value={filterDepartment}
            onChange={e => setFilterDepartment(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {departments.map(dep => (
              <option key={dep} value={dep}>
                {dep === 'all' ? 'All Departments' : dep}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4 text-left">Equipment</th>
              <th className="px-6 py-4 hidden md:table-cell">Serial</th>
              <th className="px-6 py-4 hidden lg:table-cell">Department</th>
              <th className="px-6 py-4 hidden xl:table-cell">Location</th>
              <th className="px-6 py-4 hidden lg:table-cell">Technician</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {filteredEquipment.map(eq => (
              <tr
                key={eq.id}
                className={`hover:bg-slate-50 ${
                  eq.is_scrapped ? 'bg-red-50 opacity-75' : ''
                }`}
              >
                <td className="px-6 py-4">
                  <p className="font-medium">{eq.name}</p>
                  {eq.is_scrapped && (
                    <p className="text-xs text-red-600">SCRAPPED</p>
                  )}
                </td>

                <td className="px-6 py-4 hidden md:table-cell font-mono">
                  {eq.serial_number}
                </td>

                <td className="px-6 py-4 hidden lg:table-cell">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                    {eq.department}
                  </span>
                </td>

                <td className="px-6 py-4 hidden xl:table-cell">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    {eq.location}
                  </div>
                </td>

                <td className="px-6 py-4 hidden lg:table-cell">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-slate-400" />
                    Technician #{eq.technician_id ?? '—'}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <button
                  disabled={eq.is_scrapped}
                  onClick={() => console.log("🛠 Maintenance clicked for:", eq)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    eq.is_scrapped
                      ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >

                    Maintenance
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredEquipment.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No equipment found
          </div>
        )}
      </div>
    </div>
  );
}
