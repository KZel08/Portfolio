import React, { useState, useEffect, useCallback } from 'react';
import { WorkspaceBackground } from './components/Background/WorkspaceBackground';
import { StickyBoard } from './components/StickyNotes/StickyBoard';
import { Navigation } from './components/Navigation/Navigation';
import { ProjectDetailModal } from './components/Portfolio/ProjectDetailModal';
import { AboutView } from './components/Portfolio/AboutView';
import { SkillsView } from './components/Portfolio/SkillsView';
import { ExperienceView } from './components/Portfolio/ExperienceView';
import { ContactView } from './components/Portfolio/ContactView';
import { ResumeView } from './components/Portfolio/ResumeView';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { INITIAL_NOTES, INITIAL_PROJECTS } from './data/staticContent';
import { useDataProtection } from './hooks/useDataProtection';
import { StickyNote, Project } from './types';

export function App() {
  useDataProtection();

  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');
  const [notes, setNotes] = useState<StickyNote[]>(INITIAL_NOTES);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [shuffleKey, setShuffleKey] = useState<number>(1);
  const [showAdmin, setShowAdmin] = useState<boolean>(false);

  // Sync data from database/API with graceful fallback to static definitions
  const fetchData = useCallback(async () => {
    try {
      const [notesRes, projectsRes] = await Promise.all([
        fetch('/api/notes').catch(() => null),
        fetch('/api/projects').catch(() => null)
      ]);

      if (notesRes && notesRes.ok) {
        const fetchedNotes = await notesRes.json();
        if (Array.isArray(fetchedNotes) && fetchedNotes.length > 0) {
          setNotes(fetchedNotes);
        }
      }

      if (projectsRes && projectsRes.ok) {
        const fetchedProjects = await projectsRes.json();
        if (Array.isArray(fetchedProjects) && fetchedProjects.length > 0) {
          setProjects(fetchedProjects);
        }
      }
    } catch (e) {
      console.warn('API sync fallback to offline static data', e);
    }
  }, []);

  useEffect(() => {
    fetchData();

    // Browser back/forward navigation support
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [fetchData]);

  const navigateTo = (path: string) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
  };

  const handleSelectNote = (note: StickyNote) => {
    navigateTo(note.destination);
  };

  // Derive active modal/views from path
  const activeProject = currentPath.startsWith('/projects/')
    ? projects.find((p) => `/projects/${p.id}` === currentPath)
    : currentPath === '/projects'
    ? projects[0]
    : null;

  return (
    <div className="relative min-h-screen w-full bg-[#0d0c0b] text-[#513229] font-sans select-none overflow-hidden">
      {/* Top Persistent Header Bar */}
      <Navigation
        currentPath={currentPath}
        onNavigate={navigateTo}
        onResetLayout={() => setShuffleKey((prev) => prev + 1)}
        onOpenAdmin={() => setShowAdmin(true)}
      />

      {/* Main Developer Desk Environment (Background + Interactive Sticky Board) */}
      <main className="w-full h-full pt-12">
        <WorkspaceBackground>
          <StickyBoard
            notes={notes}
            onSelectNote={handleSelectNote}
            shuffleKey={shuffleKey}
          />
        </WorkspaceBackground>
      </main>

      {/* Routed Views / Modals */}
      {activeProject && (
        <ProjectDetailModal
          project={activeProject}
          onClose={() => navigateTo('/')}
        />
      )}

      {currentPath === '/about' && (
        <AboutView
          onBack={() => navigateTo('/')}
          onNavigate={navigateTo}
        />
      )}

      {currentPath === '/skills' && (
        <SkillsView
          onBack={() => navigateTo('/')}
          onNavigate={navigateTo}
        />
      )}

      {currentPath === '/experience' && (
        <ExperienceView
          onBack={() => navigateTo('/')}
          onNavigate={navigateTo}
        />
      )}

      {currentPath === '/contact' && (
        <ContactView
          onBack={() => navigateTo('/')}
        />
      )}

      {currentPath === '/resume' && (
        <ResumeView
          onBack={() => navigateTo('/')}
        />
      )}

      {/* Owner Admin Management System */}
      {showAdmin && (
        <AdminDashboard
          onClose={() => setShowAdmin(false)}
          onRefreshData={fetchData}
        />
      )}
    </div>
  );
}

export default App;
