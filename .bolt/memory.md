# Project memory

## Product intent & audience

- Personal portfolio website for Asadullah Akbarzai, showcasing profile, CV, projects, and contact info.
- Audience: potential employers/clients and visitors from social profiles.
- Projects section features exactly four projects: MATUN 360, AfghanConnect, AI StudyMate, and UAAMIS.
- UAAMIS: University final-semester project at Shaikh Zayed University, 5-member team, Web Application category.
- Contact section persists messages to Supabase instead of being static.
- Floating robot assistant widget (bottom-right, site-wide including mobile with full-width chat panel) answers visitor questions about Asadullah: Full Stack Web Developer based in Khost, Afghanistan, 3+ years of experience building modern, responsive, high-performance, secure web apps.

## Brand personality & voice

- Professional personal-brand site; assistant communicates with the user in Pashto.
- Robot assistant persona is friendly/helpful ("Hi! Ask me about Asadullah") with locally programmed answers.

## Visual design & UX direction

- Hero features the user's real photo (`/public/asad.jpg`) in a modern frame with shine/light animation; a custom logo (`lo.png`) is used in Navbar, Footer, favicon, and Apple touch icon — never replacing the Hero photo.
- Logo rendering: rectangular frames with full logo visible via `object-contain` — no cropping or truncation; Navbar 56×40, Footer 64×40, background matched to dark navy; GitHub Pages–safe relative paths for icon assets.
- Hero background: dark navy `#050b14` with a Three.js 3D cyan (`#06b6d4`) wireframe globe — slow-rotating, gentle mouse-driven tilt, low opacity (~0.3) so text/photo stay readable.
- Three.js loaded as a lazy chunk only when the Hero mounts; site palette anchors on dark navy + glowing cyan.
- Site-wide soft animations: animated background, floating effects, staggered fade/slide-in entrances on Hero, About, Skills, Services, Projects, Education, and Contact.
- Assistant widget: dark navy robot with glowing cyan eyes that blink and follow the mouse, floating animation, speech bubble; clicking opens a dark glassmorphism chat window with quick-reply buttons (Skills & Tech Stack, View Projects, Download CV, Hire / Contact), a free-text input, and an optional voice toggle using browser speech synthesis (enabled only where supported).
- Contact form has subtle animations, inline success feedback, and a single generic user-safe error message.
- Info boxes in Hero for experience, position, and Full Stack identity.
- Social link icons (lucide-react) in Hero, footer, Contact, and CV sections.
- Project cards include image, description, category, and technology tags.
- Responsive across mobile and desktop; 3D globe and animations respect `prefers-reduced-motion` with static fallbacks.
- Avoid dead `#` placeholder hrefs — links render only when a real destination exists.

## Decisions, constraints & rationale

- Custom logo (`lo.png`) wired into Navbar, Footer, favicon, and Apple touch icon; latest pass re-fit it into proper rectangular frames (Navbar 56×40, Footer 64×40) so the mark and text show fully without crop, on a matched dark navy background. Typecheck and production build verified after each change; Hero photo intentionally unchanged.
- Contact form stores messages in a Supabase table with RLS enabled:
  - Anon role may INSERT only the four form fields; no SELECT/DELETE for the public role.
  - Validation (length limits, email format) enforced on both client and DB side.
  - No blanket authenticated read/delete over messages (an overly permissive policy was fixed).
  - Only sanitized, generic errors surfaced to users.
- Social links in a central data file; only real profiles (GitHub, Instagram, Facebook, LinkedIn, WhatsApp).
- Three.js chosen per explicit user request — an accepted exception to the default of avoiding extra packages; kept lightweight via lazy loading.
- Assistant widget is self-contained, no new packages; voice uses the browser's built-in speech synthesis.
- Existing 23 dependency audit warnings left untouched (no auto-upgrade) to avoid breaking the site.
- Security Advisor reports zero issues; verify RLS after any schema change.
- Supabase credentials must live only in secure storage/env, never in memory or committed code.

## Open questions & assumptions

- No email notification on new contact messages yet — may be wanted later.
- Facebook/LinkedIn URLs came from mobile share links; may need cleaning to canonical profile URLs.
- Project cards use stock/placeholder imagery — real screenshots may be wanted later.
- Mobile behavior of the mouse-tilt globe (no pointer) relies on the fallback/low opacity; may warrant touch-based or device-tilt interaction later.
- Assistant answers are locally programmed (no backend LLM); coverage of free-text questions is limited and may need a real AI backend later.
- Robot voice language/voice selection for speech synthesis not yet specified — currently browser default.
- Exact final logo frame sizing may still warrant user confirmation on real screens.