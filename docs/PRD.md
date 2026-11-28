# KUNAL.OS — Product & Engineering Specification

**Version:** 1.0  
**Date:** 26 November 2026  
**Status:** Initial specification  
**Product:** Interactive 3D Developer Portfolio  
**Owner:** Kunal Jain

---

# 1. PRODUCT REQUIREMENTS DOCUMENT (PRD.md)

## 1.1 Product Overview

KUNAL.OS is a personal developer portfolio built around a visually immersive workspace.

Instead of conventional navigation menus and project cards, the landing page uses interactive 3D sticky notes positioned over a static workspace background.

Each sticky note represents a portfolio section. Clicking a note triggers a zoom-in transition and opens its associated content.

The website must combine visual creativity, professional presentation, accessibility and maintainability.

## 1.2 Product Objectives

1. Create a distinctive portfolio that attracts recruiters and engineering teams.
2. Showcase completed software projects through interactive experiences.
3. Provide direct access to project demonstrations.
4. Allow the owner to add and update portfolio content without manually modifying application code.
5. Maintain good loading performance and usability across desktop and mobile devices.

## 1.3 Target Audience

- Technical recruiters.
- Software engineering hiring managers.
- Product management recruiters.
- Startup founders.
- Freelance clients.
- Other developers and engineers.

## 1.4 Core User Journey

1. Visitor opens KUNAL.OS.
2. Workspace background loads.
3. Three-dimensional sticky notes appear on the board.
4. Visitor explores available notes.
5. Visitor clicks a note.
6. The selected note zooms towards the camera.
7. Its corresponding content page opens.
8. Visitor can return to the workspace or navigate to another section.

## 1.5 Functional Requirements

### FR-01: Background Environment
- Use an owner-provided background image.
- Display it as the primary landing-page environment.
- Preserve its aspect ratio and composition.
- Use appropriate responsive cropping.
- Do not generate additional room geometry.

### FR-02: Three-Dimensional Sticky Notes
- Sticky notes must be rendered as 3D objects.
- Each note must have an individual position, rotation, depth and colour.
- Notes must have subtle shadows and realistic paper-like appearance.
- Notes must be clickable.
- Notes must remain readable.

### FR-03: Random Arrangement
- Shuffle note positions on a fresh page load.
- Select colours from a predefined palette.
- Apply small randomized rotations.
- Prevent overlapping notes.
- Keep all notes within the board boundaries.
- Preserve the same layout while the current session is active.

### FR-04: Navigation
- Every note must have an associated destination.
- Clicking a note triggers a zoom-in animation.
- The corresponding content is displayed.
- A return action restores the workspace.
- Browser back navigation should work.

### FR-05: Owner Management
An authenticated owner must be able to:

- Create a sticky note.
- Edit its title and content.
- Change its destination.
- Select or randomize its colour.
- Upload associated images.
- Publish or unpublish notes.
- Delete or archive notes.
- Preview the board arrangement.

### FR-06: Project Showcases

Initial projects and sections:

- GraPix.
- Flappy Feeder.
- Pragatify.
- Helpers.
- Technical experiments.
- About Me.
- Skills.
- Resume.
- Contact.

Project status must distinguish completed, ongoing and conceptual work.

### FR-07: Responsive Experience
- Desktop: full interactive workspace.
- Tablet: adjusted board and note arrangement.
- Mobile: simplified responsive board and accessible project navigation.

## 1.6 Non-Functional Requirements

- Smooth animation under normal desktop conditions.
- Optimize 3D rendering and image assets.
- Lazy-load nonessential content.
- Support keyboard navigation.
- Provide accessible text alternatives.
- Avoid excessive GPU usage.
- Ensure owner management is protected by authentication.

## 1.7 Out of Scope for Version 1

- Third-person character movement.
- Fully explorable 3D room.
- Multiplayer functionality.
- Complex physics simulations.
- Full-scale CMS capabilities.
- Reconstructing the desk or room in Three.js.

---

# 2. DESIGN SPECIFICATION (DESIGN_SPEC.md)

## 2.1 Visual Direction

**Theme:** Minimalist warm developer workspace.

The supplied background image will determine the overall composition.

## 2.2 Visual Elements

| Element | Specification |
|---|---|
| Background | User-provided photograph/render |
| Sticky notes | 3D paper-like objects |
| Board | Existing board in background image |
| Note colours | Curated random palette |
| Note rotation | Slight random rotation |
| Shadows | Soft directional shadows |
| Typography | Clean sans-serif |
| Animation | Smooth zoom and return transitions |

## 2.3 Sticky Note Colour Palette

Initial palette:

- Warm yellow: #F5D66C
- Sage green: #A9D8BC
- Dusty pink: #E9A99A
- Muted blue: #B9C9EB
- Lavender: #D7B7E8
- Warm beige: #E8D4A5

## 2.4 Sticky Note Interaction

1. Notes appear in randomized positions.
2. A click selects a note.
3. The selected note moves towards the camera.
4. The note scales up.
5. The background receives a subtle blur/dimming effect.
6. Content opens in a dedicated portfolio view.
7. Returning reverses the transition.

Hover effects should be minimal. No unnecessary animation should compete with the workspace.

## 2.5 Visual Hierarchy

1. Background workspace.
2. Sticky-note board.
3. Individual notes.
4. Selected project content.
5. Secondary navigation.

---

# 3. TECHNICAL ARCHITECTURE (TECHNICAL_ARCHITECTURE.md)

## 3.1 Technology Stack

| Technology | Responsibility |
|---|---|
| React | UI and component management |
| TypeScript | Type safety |
| Vite | Build system |
| Three.js | 3D rendering |
| React Three Fiber | React integration for Three.js |
| Drei | 3D utilities |
| GSAP | Transition animations |
| CSS | Layout and responsive design |
| Supabase (future) | Authentication and database |

## 3.2 Application Architecture

The application will contain four primary layers.

**Layer 1 — Environment**
- Background image.
- Image positioning.
- Responsive scaling.

**Layer 2 — 3D Interaction**
- Sticky note meshes.
- Position management.
- Random arrangement.
- Click detection.
- Animation states.

**Layer 3 — Portfolio Content**
- Project details.
- About section.
- Skills.
- Resume.
- Contact information.

**Layer 4 — Administration**
- Authentication.
- Note creation.
- Note editing.
- Content publishing.
- Data persistence.

## 3.3 Proposed Folder Structure

```text
kunal-os/
├── public/
│   ├── images/
│   │   └── workspace-bg.jpg
│   └── fonts/
├── src/
│   ├── components/
│   │   ├── Environment/
│   │   │   └── WorkspaceBackground.tsx
│   │   ├── StickyNotes/
│   │   │   ├── StickyNote.tsx
│   │   │   ├── StickyBoard.tsx
│   │   │   └── NoteAnimation.tsx
│   │   ├── Portfolio/
│   │   │   ├── ProjectPage.tsx
│   │   │   └── AboutPage.tsx
│   │   └── UI/
│   │       ├── Navigation.tsx
│   │       └── TransitionOverlay.tsx
│   ├── admin/
│   │   ├── Dashboard.tsx
│   │   └── NoteEditor.tsx
│   ├── data/
│   │   └── notes.ts
│   ├── hooks/
│   │   └── useStickyNotes.ts
│   ├── types/
│   │   └── note.ts
│   ├── App.tsx
│   ├── App.css
│   └── index.css
├── docs/
├── package.json
└── README.md
```

## 3.4 Rendering Strategy

The background will be rendered independently of the 3D scene.

Sticky notes will be positioned relative to the board's coordinate system.

The 3D camera will be configured to match the background's perspective.

This separation allows the background to remain static while the sticky notes move independently.

---

# 4. DATA MODEL (DATA_MODEL.md)

## 4.1 Sticky Note Schema

```typescript
export interface StickyNote {
  id: string;
  title: string;
  description: string;
  destination: string;
  color: string;

  position: {
    x: number;
    y: number;
    z: number;
  };

  rotation: number;

  published: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}
```

## 4.2 Example Data

```typescript
const notes = [
  {
    id: "about",
    title: "ABOUT ME",
    description: "My engineering journey",
    destination: "/about",
    color: "#F5D66C",
    published: true
  },
  {
    id: "grapix",
    title: "GRAPIX",
    description: "AI image restoration studio",
    destination: "/projects/grapix",
    color: "#A9D8BC",
    published: true
  }
];
```

Positions and rotations will be assigned by the layout algorithm rather than being permanently tied to the content.

## 4.3 Persistence

Initial version:
- Static TypeScript data.

Later version:
- Supabase database.
- Authenticated owner dashboard.
- Persistent note metadata.
- Image storage.

---

# 5. IMPLEMENTATION PLAN (IMPLEMENTATION_PLAN.md)

## Phase 1 — Foundation
- Verify React and TypeScript setup.
- Install 3D dependencies.
- Add background image.
- Configure image scaling.
- Match camera and board coordinates.

## Phase 2 — Sticky Note System
- Create 3D sticky-note geometry.
- Apply paper materials.
- Add text.
- Create random color selection.
- Implement non-overlapping placement.
- Implement randomized arrangement.

## Phase 3 — Interaction
- Add click detection.
- Implement zoom transitions.
- Add project content views.
- Implement return navigation.
- Support browser history.

## Phase 4 — Portfolio Content
- About Me.
- GraPix.
- Flappy Feeder.
- Pragatify.
- Helpers.
- Skills.
- Resume.
- Contact.

## Phase 5 — Administration
- Owner authentication.
- Note creation and editing.
- Publishing controls.
- Database integration.
- Image management.

## Phase 6 — Optimization
- Responsive layout.
- Mobile fallback.
- Rendering optimization.
- Accessibility.
- SEO.
- Production deployment.

---

# 6. TEST PLAN (TEST_PLAN.md)

## Visual Tests
- Background matches intended composition.
- Notes align with the board.
- Notes do not overlap.
- Text remains readable.
- Notes do not obscure important background elements.

## Functional Tests
- Every published note opens the correct page.
- Zoom animation works.
- Return navigation works.
- Randomization produces valid arrangements.
- Newly created notes appear correctly.
- Unpublished notes remain hidden.

## Security Tests
- Admin pages require authentication.
- Unauthenticated visitors cannot modify notes.
- Database write permissions are restricted.
- User input is validated.

## Performance Tests
- Initial loading time.
- 3D frame rate.
- Memory usage.
- Mobile rendering.
- Asset loading performance.

---

# 7. CHANGELOG (CHANGELOG.md)

## Version 1.0 — 26 November 2026

Initial project specification.

Decisions:
- Product named KUNAL.OS.
- Minimalist workspace landing page.
- User-provided background image.
- No procedural room construction.
- Three-dimensional sticky notes.
- Randomized positions and colours.
- Fixed cinematic camera.
- Interactive zoom navigation.
- Future owner-only content management system.

**Next milestone:** Integrate the supplied background image and calibrate the 3D board coordinate system.
