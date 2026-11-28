# KUNAL.OS — Product Requirements & Software Specification

**Version:** 1.0  
**Status:** Approved concept / Pre-development  
**Product owner:** Kunal Jain

## 1. Product overview

KUNAL.OS is a personal portfolio website that presents professional information through an interactive workspace photograph with three-dimensional sticky-note navigation.

The experience combines conventional portfolio functionality with lightweight 3D interactions.

The website must communicate the owner's engineering abilities, projects, technical experiments and professional experience while remaining accessible to recruiters.

## 2. Product objectives

1. Establish a distinctive professional online identity.
2. Showcase completed projects through detailed case studies.
3. Provide playable or usable project previews wherever possible.
4. Make portfolio content easy to discover.
5. Allow the owner to add new portfolio sections without modifying application source code.
6. Maintain good performance across desktop and mobile devices.

## 3. Target users

### Primary: Recruiters and engineering managers
- Quickly understand the owner's professional profile.
- Review technical skills and experience.
- Explore projects and implementations.
- Download the resume and access contact information.

### Secondary: Developers and technical visitors
- Explore technical experiments.
- Inspect project architecture.
- Try interactive demonstrations.
- Visit repositories and live deployments.

### Administrator: Portfolio owner
- Add, edit and remove sticky notes.
- Create project pages.
- Upload project images.
- Manage note colours and content.
- Preview changes before publishing.

## 4. Core user journey

1. Visitor opens the website.
2. Background photograph loads.
3. 3D sticky notes appear in their randomized arrangement.
4. Visitor selects a sticky note.
5. Selected note animates towards the camera.
6. The corresponding portfolio page opens.
7. Visitor explores the content.
8. Visitor returns to the workspace or navigates to another section.

A conventional navigation option must remain available.

## 5. Functional requirements

### FR-01: Landing page
- Display the supplied background photograph.
- Render 3D sticky notes over the photograph.
- Maintain the original image composition and proportions.
- Support responsive scaling.
- Avoid rendering unnecessary 3D room objects.

### FR-02: Sticky-note navigation
- Each note must have a title and destination.
- Notes must support individual colours.
- Notes must have slight rotation and depth.
- Clicking a note must trigger a zoom animation.
- Each note must open its associated content.
- Navigation must work with keyboard controls too.

### FR-03: Randomized layout
- Shuffle note positions on a new page load.
- Select colours from an approved palette.
- Apply small randomized rotations.
- Prevent overlapping notes.
- Keep notes within the board boundaries.
- Preserve readable text.

### FR-04: Project pages
- Support project descriptions.
- Display technology stacks.
- Include screenshots and demonstrations.
- Include GitHub and deployment links where available.
- Support embedded project previews when technically possible.

### FR-05: Admin functionality
- Authenticated owner access.
- Create, update and delete notes.
- Manage titles, colours, ordering and destinations.
- Manage project information.
- Preview the public arrangement.
- Publish changes.

### FR-06: Portfolio essentials
- About section.
- Professional skills.
- Resume download.
- Project case studies.
- Contact information.
- GitHub and LinkedIn links.

## 6. Non-functional requirements

- Responsive on desktop, tablet and mobile.
- Fast initial page rendering.
- Smooth sticky-note animations.
- Accessible text and navigation.
- Secure administrative access.
- Search-engine-friendly project content.
- Graceful fallback if WebGL is unavailable.
- No unnecessary background processes or heavy assets.

## 7. Out of scope for version 1

- Fully explorable 3D character.
- 3D room construction.
- Multiplayer functionality.
- Complex physics simulation.
- Public user accounts.
- Visitor-generated sticky notes.
- Unnecessary gaming mechanics.

## 8. Success criteria

The product is successful when:
- A recruiter can identify the owner and find the resume quickly.
- All published notes open the correct pages.
- The randomized layout remains readable.
- The owner can add projects without changing source code.
- The website works on common desktop and mobile browsers.


# KUNAL.OS — Software Requirements Specification

**Version:** 1.0

## 1. System overview

KUNAL.OS is a client-rendered React application with a 3D interaction layer and a conventional content-management layer.

## 2. Required technologies

- React
- TypeScript
- Vite
- Three.js
- React Three Fiber
- Drei
- CSS
- GSAP or equivalent animation library
- Backend and database for persistent admin functionality

## 3. Functional modules

### Module A — Landing Experience
Responsibilities:
- Load the supplied photograph.
- Initialize the 3D canvas.
- Position sticky notes.
- Initialize camera and lighting.
- Display navigation.

### Module B — Sticky Note Engine
Responsibilities:
- Create sticky-note meshes.
- Assign note content.
- Randomize positions.
- Assign colours.
- Detect user interaction.
- Execute zoom transitions.

### Module C — Portfolio Content
Responsibilities:
- Render project pages.
- Render About, Skills and Contact pages.
- Display project media.
- Provide external links.
- Support embedded demonstrations.

### Module D — Admin System
Responsibilities:
- Authenticate owner.
- Create notes.
- Update notes.
- Delete notes.
- Manage projects.
- Upload assets.
- Publish changes.

### Module E — Persistence
Responsibilities:
- Store note content.
- Store project information.
- Store asset references.
- Store published state.
- Maintain stable note identifiers.

## 4. Performance requirements

- Avoid unnecessary 3D objects.
- Use optimized textures.
- Limit unnecessary render-loop updates.
- Avoid repeatedly recreating static geometries.
- Use efficient animation.
- Lazy-load project media.
- Avoid loading every project iframe on the homepage.

## 5. Accessibility requirements

- Keyboard-accessible note navigation.
- Semantic HTML for portfolio content.
- Visible focus indicators.
- Appropriate colour contrast.
- Reduced-motion support.
- Text alternatives for meaningful images.
- Conventional navigation fallback.

## 6. Browser requirements

Support current versions of:
- Chrome
- Firefox
- Edge
- Safari

Gracefully degrade to a conventional portfolio interface when WebGL is unavailable.

## 7. Error handling

The application must handle:
- Missing background assets.
- Failed project previews.
- Invalid note destinations.
- Missing project images.
- Failed admin authentication.
- Network interruptions.

A failure in the 3D layer must not make the professional portfolio inaccessible.



# KUNAL.OS — Technical Architecture Document

**Version:** 1.0

## 1. Architecture overview

The application consists of four principal layers:

1. Background rendering layer.
2. Three-dimensional sticky-note layer.
3. Portfolio content layer.
4. Administrative and persistence layer.

## 2. Rendering architecture

### Background layer
- Implemented using a normal HTML image element or CSS background.
- Uses the supplied photograph.
- Does not require Three.js.
- Provides a fixed visual reference for note positioning.

### 3D interaction layer
- Implemented with React Three Fiber.
- Uses a transparent WebGL canvas.
- Contains sticky-note meshes only.
- Uses a fixed camera in version 1.
- Uses raycasting for click detection.
- Maps note positions to the background photograph.

### Content layer
- Implemented with React components.
- Displays project information and other portfolio pages.
- Uses HTML for text, buttons, images and forms.
- Displays project previews in modals or dedicated routes.

### Administration layer
- Protected administrative routes.
- Authenticated owner access.
- CRUD operations for notes and projects.
- Persistent database storage.

## 3. Important coordinate system

The photograph and 3D canvas must share the same layout dimensions.

Use normalized board coordinates:

- X: 0 to 1 across the board.
- Y: 0 to 1 vertically across the board.

The rendering system converts normalized coordinates into the 3D camera coordinate system.

This allows note placement to remain consistent when the viewport changes.

## 4. Suggested folder structure

```text
kunal-os/
├── public/
│   ├── images/
│   │   └── workspace-background.webp
│   └── icons/
│
├── src/
│   ├── components/
│   │   ├── Background/
│   │   ├── StickyNotes/
│   │   ├── Navigation/
│   │   ├── ProjectWindow/
│   │   └── Shared/
│   │
│   ├── scenes/
│   │   ├── PortfolioScene.tsx
│   │   ├── StickyBoard.tsx
│   │   └── StickyNote.tsx
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   │
│   ├── admin/
│   │   ├── AdminLogin.tsx
│   │   ├── Dashboard.tsx
│   │   └── NoteEditor.tsx
│   │
│   ├── data/
│   │   ├── notes.ts
│   │   └── projects.ts
│   │
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
│
├── docs/
├── package.json
└── README.md
```

## 5. Rendering performance

- Use a transparent canvas over the background.
- Avoid creating unnecessary meshes.
- Reuse note geometry and materials where practical.
- Use demand-based rendering when the scene is idle, with rendering enabled during animations.
- Use appropriate device pixel ratios.
- Ensure pointer events are handled only by interactive elements.

## 6. Future extensions

- Third-person camera exploration.
- Additional workspace environments.
- Advanced 3D transitions.
- More interactive engineering demonstrations.
- Persistent analytics.

These are future capabilities, not version 1 dependencies.



# KUNAL.OS — UI/UX Interaction Specification

**Version:** 1.0

## 1. Landing page

The visitor should immediately see the supplied workspace photograph.

Sticky notes appear as physical 3D objects on the board.

The landing page must not require an introductory loading animation or complicated onboarding.

## 2. Sticky-note interaction states

Each sticky note has these states:

- Initial
- Idle
- Focused
- Selected
- Transitioning
- Returning

### Initial
Note is positioned and rendered on the board.

### Idle
Note remains visible and can be selected.

### Focused
Optional subtle visual feedback when keyboard focus is applied.

### Selected
The selected note lifts from the board.

### Transitioning
The selected note zooms towards the camera while the background dims.

### Returning
The note returns to its original location when the visitor closes the page.

## 3. Navigation behaviour

- Every note has a unique identifier.
- Every note has a destination.
- Selecting a note opens the corresponding content.
- Closing the content returns the visitor to the landing page.
- Browser back navigation should behave correctly.
- Direct links to project pages must work.

## 4. Animation behaviour

Animations must:
- Use consistent easing.
- Avoid abrupt movement.
- Maintain stable note identity.
- Avoid overlapping transitions.
- Support reduced-motion preferences.

## 5. Conventional navigation

Provide a minimal navigation interface for:
- Home
- About
- Projects
- Resume
- Contact

This navigation must remain usable without interacting with the 3D scene.

## 6. Project window behaviour

Project windows may support:
- Overview
- Technology stack
- Screenshots
- Technical details
- Live preview
- GitHub link
- Close action

Large project experiences may open as dedicated pages rather than constrained modals.

## 7. Monitor display

The current visual specification treats the monitor as part of the supplied background photograph.

The previously discussed scrolling code display can be implemented as an optional HTML overlay aligned with the monitor screen, if desired. It is not part of the 3D object layer.

## 8. Accessibility

- All notes need accessible text labels.
- Keyboard navigation must be supported.
- Focus must remain visible.
- Escape should close an active modal.
- Reduced-motion mode should simplify transitions.



# KUNAL.OS — Data Model & Content Specification

**Version:** 1.0

## 1. Sticky note data model

Each sticky note should contain:

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| title | string | Visible note heading |
| subtitle | string | Optional secondary text |
| colour | string | Approved colour value |
| positionSlot | string | Board placement slot |
| rotation | number | Small rotation value |
| destination | string | Target page or project |
| type | string | About, project, skills, contact etc. |
| enabled | boolean | Publication state |
| createdAt | date | Creation timestamp |
| updatedAt | date | Last update timestamp |

## 2. Project data model

Each project should contain:

- Unique project ID.
- Project name.
- Short description.
- Full description.
- Project status.
- Technology stack.
- Role and personal contribution.
- Screenshots.
- Live demo URL.
- GitHub URL.
- Challenges.
- Solutions.
- Outcomes.
- Creation and update dates.

## 3. Project status values

Use:
- Completed
- In progress
- Prototype
- Concept

The public interface must distinguish between these statuses.

## 4. Randomization rules

Randomization is visual only.

It must not change:
- Note IDs.
- Note destinations.
- Project associations.
- Publication state.
- Content.

The layout engine should:
1. Retrieve all published notes.
2. Retrieve valid placement slots.
3. Shuffle slot assignments.
4. Assign approved colours.
5. Generate bounded rotations.
6. Validate collisions.
7. Render the final layout.

Use a deterministic random seed during testing.

## 5. Example initial content

Suggested notes:

| Note | Destination |
|---|---|
| ABOUT ME | About page |
| PROJECTS | Projects overview |
| GraPix | GraPix case study |
| FLAPPY FEEDER | Game preview |
| PRAGATIFY | Pragatify case study |
| HELPERS | Product case study |
| TECH STACK | Skills page |
| RESUME | Resume |
| CONTACT | Contact page |

Only publish notes corresponding to content that is ready.

## 6. Future content expansion

The owner must be able to create additional notes without modifying the React source code.

When the current board reaches capacity, additional content must be handled using an additional board view, alternate layout or dedicated project index.


# KUNAL.OS — Admin CMS Specification

**Version:** 1.0

## 1. Purpose

The admin interface allows the portfolio owner to manage content independently from the public landing page.

## 2. Authentication

- Owner-only authentication.
- No public registration.
- Secure server-side session handling.
- Protected administrative endpoints.
- Secure password handling through an authentication provider.
- Rate limiting for login attempts.

A hidden URL or button is not considered authentication.

## 3. Dashboard

The dashboard should provide:

- Total published notes.
- Draft notes.
- Published projects.
- Recent changes.
- Add-note action.
- Add-project action.

## 4. Note management

The owner must be able to:

- Create a note.
- Edit its title.
- Add a subtitle.
- Select its colour.
- Assign its destination.
- Enable or disable it.
- Delete or archive it.
- Preview its appearance.
- Preview randomized board arrangements.

## 5. Project management

The owner must be able to:

- Add a project.
- Edit its description.
- Set project status.
- Add technologies.
- Upload screenshots.
- Add repository and demo links.
- Publish or unpublish a project.

## 6. Publishing workflow

Recommended workflow:

Draft → Preview → Publish

Changes should not automatically become public before publishing.

## 7. Security

- Authentication must be enforced by the backend.
- Public users must not have write access.
- Validate uploaded file types and sizes.
- Sanitize user-provided content.
- Protect administrative actions against unauthorized requests.
- Keep secrets out of frontend environment variables.



# KUNAL.OS — Testing & Quality Assurance Plan

**Version:** 1.0

## 1. Visual testing

- Verify the supplied background loads correctly.
- Verify image proportions.
- Verify sticky notes align with the board.
- Verify note dimensions and readability.
- Verify colours are distinguishable.
- Verify responsive positioning.

## 2. Randomization testing

- Confirm notes shuffle on a new session.
- Confirm colours are selected from the approved palette.
- Confirm rotations remain within limits.
- Confirm no notes overlap.
- Confirm no notes leave the board.
- Confirm all destinations remain correct.
- Confirm new notes are assigned valid positions.

## 3. Interaction testing

- Click every note.
- Verify the correct destination opens.
- Verify zoom animation.
- Verify close behaviour.
- Verify browser back navigation.
- Verify keyboard accessibility.
- Verify reduced-motion behaviour.

## 4. Content testing

- Verify project descriptions.
- Verify technology labels.
- Verify project statuses.
- Verify repository links.
- Verify deployment links.
- Verify resume download.
- Verify contact information.

## 5. Admin testing

- Verify unauthorized users cannot access admin functions.
- Verify valid owner login.
- Verify note creation.
- Verify note editing.
- Verify deletion and archiving.
- Verify project creation.
- Verify publishing workflow.
- Verify uploaded asset validation.

## 6. Performance testing

- Measure initial loading.
- Monitor 3D rendering performance.
- Test on lower-powered devices.
- Check large image sizes.
- Check memory consumption.
- Check for unnecessary rendering.
- Test with WebGL disabled.

## 7. Release conditions

The website cannot be released until:
- No critical navigation errors remain.
- The background and notes align correctly.
- Every published note opens the correct destination.
- Admin access is protected.
- Resume and contact links work.
- Mobile users can access all important content.