# Design Guidelines: Drumbeat Detection App

## Design Approach

**Selected Approach**: Hybrid - Drawing inspiration from professional audio software (Ableton Live, FL Studio) combined with the clean, focused aesthetic of Shazam. This creates a functional yet visually engaging music production tool.

**Key Design Principles**:
- Real-time clarity: All active elements must be immediately scannable
- Visual feedback: Every interaction provides instant visual confirmation
- Professional feel: Serious audio tool aesthetic with modern polish
- Dark interface default: Reduces eye strain during extended use, makes visualizations pop

---

## Typography

**Font Families**:
- Primary: 'Inter' (Google Fonts) - UI elements, labels, BPM readouts
- Monospace: 'JetBrains Mono' (Google Fonts) - Technical data, timestamps, beat counts

**Hierarchy**:
- Hero numbers (BPM): text-6xl to text-8xl, font-bold
- Section headers: text-xl, font-semibold, tracking-wide
- Control labels: text-sm, font-medium, uppercase, tracking-wider
- Data readouts: text-base to text-lg, tabular-nums
- Status messages: text-sm, font-normal

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, and 12 for consistent rhythm.
- Component padding: p-4, p-6, p-8
- Section gaps: gap-4, gap-6, gap-8
- Element margins: m-2, m-4, m-6

**Grid Structure**:
- Single column on mobile (base)
- Two-zone layout on desktop: Main visualization (70%) + Controls sidebar (30%)
- Full-width waveform visualization spanning top 40% of viewport
- Bottom 60% split: Drum notation (left) + Controls panel (right)

**Container Constraints**:
- Main app: w-full, h-screen (fixed viewport, no scroll)
- Visualization panels: Fixed aspect ratios, responsive scaling
- Control panels: max-w-sm on larger screens

---

## Component Library

### Core Visualization Components

**Waveform Display**:
- Full-width canvas element at top of interface
- Height: h-48 to h-64 on desktop, h-32 on mobile
- Real-time audio waveform with beat markers overlaid
- Grid lines for timing reference
- Rounded corners: rounded-lg
- Subtle border treatment

**Drum Notation Display**:
- Canvas-based staff notation showing detected drum hits
- 5-line staff with standard drum notation symbols
- Scrolling timeline (right-to-left)
- Height: h-80 to h-96
- Shows last 8-16 beats depending on tempo

**BPM Display**:
- Large, prominent readout (text-7xl or text-8xl)
- Animated on tempo changes
- Label "BPM" in smaller text above/below
- Positioned in controls sidebar or floating overlay

### Control Components

**Recording Controls**:
- Large circular button for Start/Stop (w-20 h-20 to w-24 h-24)
- Icon changes: Microphone (idle) → Stop square (recording)
- Pulsing animation when recording
- Secondary controls: Reset, Export (smaller, w-12 h-12)

**Status Indicators**:
- Recording state: "Listening", "Analyzing", "Idle"
- Audio level meter: Vertical bar showing input volume
- Beat confidence indicator: Visual feedback on detection accuracy
- Connection status for microphone permission

**Settings Panel** (collapsible):
- Sensitivity slider for beat detection threshold
- Audio input device selector
- Notation display options (standard/simplified)
- Toggle switches: Grid overlay, Metronome click

### Data Display Components

**Beat Counter**:
- Running count of detected beats
- Format: "142 beats" with subtle animation on increment
- Reset with recording

**Timestamp/Duration**:
- Monospace font showing elapsed recording time
- Format: "00:00:00" (HH:MM:SS)

**Detection Confidence Meter**:
- Small bar graph or percentage showing algorithm confidence
- Updates in real-time with each detected beat

---

## Interaction Patterns

**Primary Actions**:
- Single large button dominates control panel
- Click/tap to start listening
- Click/tap again to stop
- No confirmation dialogs for quick workflow

**Secondary Actions**:
- Settings accessible via icon button (gear/cog)
- Export/save notation via icon button (download)
- Clear/reset via icon button (trash/refresh)

**Feedback Mechanisms**:
- Beat flash: Brief highlight on waveform at detection point
- Notation appears instantly on staff
- BPM updates smoothly with running average
- Visual pulse synchronized with detected tempo

---

## Visual Enhancements

**Animations** (minimal, purposeful):
- Recording pulse: Subtle scale animation (scale-105) on record button
- Beat flash: Quick opacity fade (duration-150) on waveform markers
- BPM update: Gentle number transition (transition-all duration-300)
- Staff scroll: Smooth translation as new beats appear

**Visual Hierarchy**:
- Waveform: Most prominent, eye-catching visualization
- Drum notation: Secondary focus, clear and readable
- Controls: Accessible but not competing for attention
- BPM: Large but positioned to not obstruct visualizations

---

## Responsive Behavior

**Mobile (< 768px)**:
- Stack all elements vertically
- Waveform: h-32, full width
- Controls: Fixed bottom bar with primary button centered
- Notation: Scrollable horizontal view, h-48
- BPM: Floating overlay top-right

**Tablet (768px - 1024px)**:
- Two-row layout: Visualizations on top, controls below
- Side-by-side notation and BPM display

**Desktop (> 1024px)**:
- Sidebar layout with all controls grouped right
- Maximum visualization space for waveform and notation
- BPM prominently displayed in control sidebar

---

## Accessibility

- Keyboard shortcuts: Space (start/stop), R (reset), S (settings)
- ARIA labels on all icon buttons
- Focus indicators on interactive elements
- Screen reader announcements for beat detection events
- High contrast mode support for visualizations
- Minimum touch target size: 44x44px for all buttons

---

## Icons

**Icon Library**: Heroicons (via CDN)
- Microphone icon (recording start)
- Stop square (recording active)
- Cog/gear (settings)
- Arrow down (export)
- Arrow path (reset)
- Speaker wave (audio level)

---

## Images

**No hero images or decorative imagery needed** - this is a functional tool where the real-time visualizations are the primary visual content. All visual interest comes from the animated waveforms, notation, and data displays.