export interface StickyNote {
  id: string;
  title: string;
  description: string;
  destination: string;
  color: string;
  published: boolean;
  display_order: number;
}

export interface PlacedNote extends StickyNote {
  x: number; // 0 to 1 relative to board
  y: number; // 0 to 1 relative to board
  rotation: number; // slight radians or degrees
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  status: 'Completed' | 'In Development' | 'Concept / Architecture';
  description: string;
  technologies: string[];
  highlights: string[];
  github_url?: string;
  demo_url?: string;
  featured: boolean;
  display_order: number;
}

export interface ContactMessagePayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}
