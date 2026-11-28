import React, { useState, useEffect } from 'react';
import { StickyNote, Project } from '../../types';
import { Lock, LogOut, Plus, Trash2, Edit3, X, Eye, EyeOff, AlertCircle } from 'lucide-react';

interface AdminDashboardProps {
  onClose: () => void;
  onRefreshData: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose, onRefreshData }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');

  const [activeTab, setActiveTab] = useState<'notes' | 'projects' | 'messages'>('notes');
  const [notes, setNotes] = useState<StickyNote[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<any[]>([]);

  // Note Edit State
  const [editingNote, setEditingNote] = useState<StickyNote | null>(null);
  const [isNewNote, setIsNewNote] = useState<boolean>(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          setIsAuthenticated(true);
          loadData();
        }
      })
      .catch(() => {});
  }, []);

  const loadData = async () => {
    try {
      const [notesRes, projectsRes, msgRes] = await Promise.all([
        fetch('/api/notes'),
        fetch('/api/projects'),
        fetch('/api/contact/messages')
      ]);
      if (notesRes.ok) setNotes(await notesRes.json());
      if (projectsRes.ok) setProjects(await projectsRes.json());
      if (msgRes.ok) setMessages(await msgRes.json());
    } catch (e) {
      console.error('Failed to load admin data', e);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }
      setIsAuthenticated(true);
      loadData();
    } catch (err: any) {
      setLoginError(err.message || 'Login failed');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setIsAuthenticated(false);
  };

  const handleSaveNote = async () => {
    if (!editingNote) return;
    try {
      const url = isNewNote ? '/api/notes' : `/api/notes/${editingNote.id}`;
      const method = isNewNote ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingNote)
      });
      if (!res.ok) throw new Error('Save note failed');
      setEditingNote(null);
      setIsNewNote(false);
      loadData();
      onRefreshData();
    } catch (e: any) {
      alert(e.message || 'Error saving sticky note');
    }
  };

  const handleDeleteNote = async (id: string) => {
    if (!confirm(`Are you sure you want to delete note "${id}"?`)) return;
    try {
      const res = await fetch(`/api/notes/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete note failed');
      loadData();
      onRefreshData();
    } catch (e: any) {
      alert(e.message || 'Error deleting sticky note');
    }
  };

  const handleToggleNotePublish = async (note: StickyNote) => {
    try {
      await fetch(`/api/notes/${note.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !note.published })
      });
      loadData();
      onRefreshData();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#513229]/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#F4F1E2] border-2 border-[#513229] rounded-2xl shadow-2xl overflow-hidden my-auto text-[#513229]">
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#D7D4B1] bg-[#FCE6B7]/60">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#513229] text-[#F4F1E2] font-bold flex items-center justify-center text-xs shadow-xs">
              <Lock size={14} />
            </div>
            <h2 className="text-base font-bold text-[#513229]">Admin Portal</h2>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F1E2] border border-[#513229]/30 text-[#513229] text-xs font-bold hover:bg-[#FCE6B7]"
              >
                <LogOut size={13} /> Logout
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[#F4F1E2] border border-[#513229]/30 text-[#513229] hover:bg-[#FCE6B7]"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Auth Check or Main Dashboard */}
        {!isAuthenticated ? (
          <div className="p-8 max-w-sm mx-auto text-center">
            <h3 className="text-lg font-bold text-[#513229] mb-1">Owner Sign In</h3>
            <p className="text-xs text-[#513229]/70 mb-5">Enter administrator credentials to manage portfolio and sticky notes.</p>

            <form onSubmit={handleLogin} className="space-y-3.5 text-left">
              {loginError && (
                <div className="p-2.5 rounded bg-[#FCE6B7] border border-[#513229]/30 text-[#513229] text-xs font-bold flex items-center gap-1.5">
                  <AlertCircle size={14} /> {loginError}
                </div>
              )}
              <div>
                <label className="block text-[11px] font-mono font-bold text-[#513229] mb-1">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F4F1E2] border border-[#513229]/30 text-xs text-[#513229] focus:outline-none focus:border-[#513229]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono font-bold text-[#513229] mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3 py-2 rounded-lg bg-[#F4F1E2] border border-[#513229]/30 text-xs text-[#513229] focus:outline-none focus:border-[#513229]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#513229] hover:bg-[#684136] text-[#F4F1E2] font-bold text-xs mt-2 shadow-sm cursor-pointer"
              >
                Authenticate
              </button>
            </form>
          </div>
        ) : (
          <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
            {/* Tabs */}
            <div className="flex border-b border-[#D7D4B1] gap-4">
              <button
                onClick={() => setActiveTab('notes')}
                className={`pb-3 text-xs font-bold uppercase tracking-wider font-mono border-b-2 transition-all ${
                  activeTab === 'notes'
                    ? 'border-[#513229] text-[#513229]'
                    : 'border-transparent text-[#513229]/60 hover:text-[#513229]'
                }`}
              >
                Sticky Notes ({notes.length})
              </button>
              <button
                onClick={() => setActiveTab('projects')}
                className={`pb-3 text-xs font-bold uppercase tracking-wider font-mono border-b-2 transition-all ${
                  activeTab === 'projects'
                    ? 'border-[#513229] text-[#513229]'
                    : 'border-transparent text-[#513229]/60 hover:text-[#513229]'
                }`}
              >
                Projects ({projects.length})
              </button>
              <button
                onClick={() => setActiveTab('messages')}
                className={`pb-3 text-xs font-bold uppercase tracking-wider font-mono border-b-2 transition-all ${
                  activeTab === 'messages'
                    ? 'border-[#513229] text-[#513229]'
                    : 'border-transparent text-[#513229]/60 hover:text-[#513229]'
                }`}
              >
                Contact Inbox ({messages.length})
              </button>
            </div>

            {/* TAB: Sticky Notes */}
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-xs text-[#513229]/80 font-medium">Manage interactive 3D sticky notes placed on the desk corkboard.</p>
                  <button
                    onClick={() => {
                      setIsNewNote(true);
                      setEditingNote({
                        id: `note-${Date.now()}`,
                        title: 'NEW NOTE',
                        description: 'Custom note content',
                        destination: '/projects',
                        color: '#FCE6B7',
                        published: true,
                        display_order: notes.length + 1
                      });
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#513229] hover:bg-[#684136] text-[#F4F1E2] text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <Plus size={14} /> Add Note
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {notes.map((note) => (
                    <div
                      key={note.id}
                      className="p-3.5 rounded-xl bg-[#F4F1E2] border-2 border-[#513229]/20 flex items-start justify-between gap-3 shadow-xs"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          style={{ backgroundColor: note.color }}
                          className="w-8 h-8 rounded shrink-0 shadow-sm border border-[#513229]/30"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#513229]">{note.title}</span>
                            <span className="text-[10px] font-mono text-[#513229]/70 font-semibold">({note.destination})</span>
                          </div>
                          <p className="text-xs text-[#513229]/80 font-medium line-clamp-1 mt-0.5">{note.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleToggleNotePublish(note)}
                          className={`p-1.5 rounded border ${note.published ? 'text-[#513229] bg-[#D8EBF9] border-[#513229]/30' : 'text-[#513229]/50 bg-[#D7D4B1] border-[#513229]/20'}`}
                          title={note.published ? 'Published (Click to hide)' : 'Unpublished (Click to show)'}
                        >
                          {note.published ? <Eye size={14} /> : <EyeOff size={14} />}
                        </button>
                        <button
                          onClick={() => {
                            setIsNewNote(false);
                            setEditingNote({ ...note });
                          }}
                          className="p-1.5 rounded text-[#513229] bg-[#FCE6B7] border border-[#513229]/30 hover:bg-[#ebd5a7]"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="p-1.5 rounded text-[#513229] bg-[#D7D4B1] border border-[#513229]/30 hover:bg-[#c9c6a3]"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: Projects */}
            {activeTab === 'projects' && (
              <div className="space-y-4">
                <p className="text-xs text-[#513229]/80 font-medium">Live projects synced from database.</p>
                <div className="space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id} className="p-4 rounded-xl bg-[#F4F1E2] border-2 border-[#513229]/20 flex justify-between items-start shadow-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-[#513229]">{proj.title}</h4>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D8EBF9] text-[#513229] font-mono font-bold border border-[#513229]/20">
                            {proj.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#513229]/80 font-medium mt-1">{proj.tagline}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: Messages */}
            {activeTab === 'messages' && (
              <div className="space-y-4">
                <p className="text-xs text-[#513229]/80 font-medium">Inbound inquiries from the portfolio contact form.</p>
                {messages.length === 0 ? (
                  <p className="text-xs text-[#513229]/60 font-mono font-bold">No contact messages received yet.</p>
                ) : (
                  <div className="space-y-3">
                    {messages.map((m) => (
                      <div key={m.id} className="p-4 rounded-xl bg-[#F4F1E2] border-2 border-[#513229]/20 space-y-2 shadow-xs">
                        <div className="flex justify-between items-baseline">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#513229]">{m.name}</span>
                            <span className="text-[11px] font-mono text-[#513229]/70 font-semibold">({m.email})</span>
                          </div>
                          <span className="text-[10px] font-mono text-[#513229]/60 font-bold">{m.created_at}</span>
                        </div>
                        <p className="text-xs font-bold text-[#513229]">{m.subject}</p>
                        <p className="text-xs text-[#513229] leading-relaxed bg-[#D8EBF9]/30 p-3 rounded-lg border border-[#513229]/15">
                          {m.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Modal Note Editor */}
        {editingNote && (
          <div className="fixed inset-0 z-60 bg-[#513229]/60 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-[#F4F1E2] border-2 border-[#513229] rounded-xl p-5 space-y-3 shadow-2xl">
              <h3 className="text-sm font-bold text-[#513229]">
                {isNewNote ? 'Create Sticky Note' : `Edit Sticky Note: ${editingNote.title}`}
              </h3>
              <div>
                <label className="block text-[11px] font-mono font-bold text-[#513229] mb-1">Title</label>
                <input
                  type="text"
                  value={editingNote.title}
                  onChange={(e) => setEditingNote({ ...editingNote, title: e.target.value })}
                  className="w-full px-3 py-1.5 rounded bg-[#F4F1E2] border border-[#513229]/30 text-xs text-[#513229] focus:outline-none focus:border-[#513229]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono font-bold text-[#513229] mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editingNote.description}
                  onChange={(e) => setEditingNote({ ...editingNote, description: e.target.value })}
                  className="w-full px-3 py-1.5 rounded bg-[#F4F1E2] border border-[#513229]/30 text-xs text-[#513229] focus:outline-none focus:border-[#513229]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono font-bold text-[#513229] mb-1">Destination URL / Route</label>
                <input
                  type="text"
                  value={editingNote.destination}
                  onChange={(e) => setEditingNote({ ...editingNote, destination: e.target.value })}
                  placeholder="/projects/grapix or /about"
                  className="w-full px-3 py-1.5 rounded bg-[#F4F1E2] border border-[#513229]/30 text-xs text-[#513229] focus:outline-none focus:border-[#513229]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono font-bold text-[#513229] mb-1">Color Palette</label>
                <div className="flex gap-2">
                  {['#FCE6B7', '#D8EBF9', '#F4F1E2', '#D7D4B1', '#513229'].map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setEditingNote({ ...editingNote, color: col })}
                      style={{ backgroundColor: col }}
                      className={`w-7 h-7 rounded-full border-2 transition-transform ${editingNote.color === col ? 'scale-110 border-[#513229]' : 'border-black/20'}`}
                      title={col}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#D7D4B1]">
                <button
                  type="button"
                  onClick={() => setEditingNote(null)}
                  className="px-3 py-1.5 rounded bg-[#D7D4B1] text-xs font-bold text-[#513229]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="px-4 py-1.5 rounded bg-[#513229] text-[#F4F1E2] font-bold text-xs"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
