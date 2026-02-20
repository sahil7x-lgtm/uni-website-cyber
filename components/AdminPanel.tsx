
import React, { useState } from 'react';
import { Database, Plus, Search, UserCheck, ShieldAlert, Car, X, Save, ChevronLeft, ChevronRight } from 'lucide-react';
import { DatabaseEntry } from '../types';

interface AdminPanelProps {
  entries: DatabaseEntry[];
  onUpdateEntry: (updatedEntry: DatabaseEntry) => void;
}

const ITEMS_PER_PAGE = 10;

export const AdminPanel: React.FC<AdminPanelProps> = ({ entries, onUpdateEntry }) => {
  const [editingEntry, setEditingEntry] = useState<DatabaseEntry | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter entries based on search term
  const filteredEntries = entries.filter(entry => 
    entry.identifier.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.details.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedEntries = filteredEntries.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleEditClick = (entry: DatabaseEntry) => {
    setEditingEntry({ ...entry });
  };

  const handleModalClose = () => {
    setEditingEntry(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEntry) {
      onUpdateEntry(editingEntry);
      setEditingEntry(null);
    }
  };

  const goToPage = (page: number) => {
    setCurrentPage(Math.min(Math.max(1, page), totalPages));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Registry Database</h2>
          <p className="text-slate-500 text-sm">Manage authorized personnel and vehicle watchlists.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input 
              type="text" 
              placeholder="Search registry..." 
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1); // Reset to first page on search
              }}
              className="pl-10 pr-4 py-2 bg-slate-900 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition w-full sm:w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-bold transition shadow-lg shadow-blue-500/20 whitespace-nowrap">
            <Plus size={16} /> ADD NEW
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Total Registry" value={entries.length} icon={<Database className="text-blue-400" />} />
        <StatCard label="Authorized" value={entries.filter(e => e.status === 'AUTHORIZED').length} icon={<UserCheck className="text-green-400" />} />
        <StatCard label="On Watchlist" value={entries.filter(e => e.status === 'FLAGGED').length} icon={<ShieldAlert className="text-red-400" />} />
      </div>

      <div className="glass rounded-2xl overflow-hidden border border-white/5 flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-900/50 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              <tr>
                <th className="px-6 py-4">Identity / Identifier</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Details</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {paginatedEntries.length > 0 ? (
                paginatedEntries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-white/5 transition group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center border border-white/5 overflow-hidden">
                          {entry.type === 'PERSON' ? (
                            <img src={entry.avatar} className="w-full h-full object-cover" alt="" />
                          ) : (
                            <Car className="text-slate-400" size={20} />
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">{entry.identifier}</div>
                          <div className="text-[10px] text-slate-500">{entry.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${entry.type === 'PERSON' ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'}`}>
                        {entry.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={entry.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-slate-400 truncate max-w-[200px]">{entry.details}</div>
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <button 
                        onClick={() => handleEditClick(entry)}
                        className="text-blue-500 hover:text-blue-400 transition text-xs font-bold px-3 py-1 hover:bg-blue-500/10 rounded-lg"
                      >
                        EDIT
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500 italic text-sm">
                    No matching entries found in the registry.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {filteredEntries.length > 0 && (
          <div className="p-4 border-t border-white/5 bg-slate-900/30 flex items-center justify-between">
            <div className="text-xs text-slate-500 font-medium">
              Showing <span className="text-slate-300">{startIndex + 1}</span> to <span className="text-slate-300">{Math.min(startIndex + ITEMS_PER_PAGE, filteredEntries.length)}</span> of <span className="text-slate-300">{filteredEntries.length}</span> results
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-white/5 text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft size={18} />
              </button>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition ${
                      currentPage === page 
                        ? 'bg-blue-600 text-white' 
                        : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg hover:bg-white/5 text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Modal Overlay */}
      {editingEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-200">
          <div className="glass w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-slate-900/50">
              <h3 className="text-lg font-bold">Edit Registry Entry</h3>
              <button onClick={handleModalClose} className="p-2 hover:bg-white/5 rounded-full transition text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Identifier (Name/Plate)</label>
                <input 
                  type="text" 
                  value={editingEntry.identifier}
                  onChange={(e) => setEditingEntry({...editingEntry, identifier: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Status</label>
                <select 
                  value={editingEntry.status}
                  onChange={(e) => setEditingEntry({...editingEntry, status: e.target.value as any})}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition appearance-none"
                >
                  <option value="AUTHORIZED">AUTHORIZED</option>
                  <option value="FLAGGED">FLAGGED</option>
                  <option value="GUEST">GUEST</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Entry Details</label>
                <textarea 
                  value={editingEntry.details}
                  onChange={(e) => setEditingEntry({...editingEntry, details: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition resize-none"
                  placeholder="Additional notes about this entry..."
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={handleModalClose}
                  className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-sm font-bold hover:bg-white/5 transition"
                >
                  CANCEL
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-sm font-bold text-white transition flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
                >
                  <Save size={18} /> SAVE CHANGES
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const StatusBadge = ({ status }: { status: DatabaseEntry['status'] }) => {
  const styles = {
    AUTHORIZED: 'bg-green-500/10 text-green-400',
    FLAGGED: 'bg-red-500/10 text-red-400',
    GUEST: 'bg-slate-500/10 text-slate-400',
  };
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${styles[status]}`}>
      {status}
    </span>
  );
};

const StatCard = ({ label, value, icon }: { label: string, value: number | string, icon: React.ReactNode }) => (
  <div className="glass p-4 rounded-xl flex items-center justify-between border border-white/5 transition-all hover:bg-white/5">
    <div>
      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </div>
    <div className="p-3 bg-slate-800 rounded-lg border border-white/5">{icon}</div>
  </div>
);
