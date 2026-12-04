# HW-Sec Trainer

A mobile-first Progressive Web App (PWA) for learning hardware security, including side-channel analysis, fault injection, and embedded security concepts.

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS (mobile-first, dark mode default)
- **PWA**: vite-plugin-pwa (installable, offline support)
- **Python Runtime**: Pyodide (runs in browser via Web Worker)
- **Code Editor**: CodeMirror 6
- **Backend**: Supabase (auth + progress sync)
- **Hosting**: Cloudflare Pages or Vercel (free tier)

## Features

- **Track-based learning**: 9 tracks covering Python, C, assembly, networking, hardware interfaces, cryptography, firmware security, and AI for side-channel
- **Python exercises**: Write code in the browser, run with Pyodide, auto-check against test cases
- **Quizzes & Flashcards**: For non-runnable topics
- **Progress tracking**: Completed lessons, streak, per-track percentage
- **Offline-first**: Works without internet after first load
- **Cross-device sync**: Login with Supabase to sync progress
- **Portfolio**: Track your completed mini-projects

## Setup Instructions

### Prerequisites

- Node.js 18+ (download from https://nodejs.org/)
- Git (optional, for version control)

### Step 1: Install Dependencies

**Windows PowerShell users**: You may need to enable script execution first:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then install dependencies:
```bash
cd hw-sec-trainer
npm install
```

### Step 2: Run Development Server

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Step 3: Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Milestone 1: PWA Installation

To test the PWA installation on Android:

1. Run `npm run dev` or deploy the built `dist/` folder
2. Open Chrome on your Android phone and navigate to the URL
3. Tap the three-dot menu → "Add to Home screen" or "Install app"
4. The app should install and appear as a standalone app

## Milestone 2: Python Editor (Coming Soon)

- CodeMirror 6 integration for code editing
- Pyodide Web Worker for running Python without freezing UI
- Auto-checking test cases for exercises

## Milestone 3: Lesson System (Coming Soon)

- Lessons loaded from JSON/Markdown files in `src/content/`
- Local progress tracking with localStorage
- "Continue where you left off" feature

## Milestone 4: Supabase Sync (Coming Soon)

You'll need to:
1. Create a free Supabase account at https://supabase.com/
2. Create a new project
3. Enable Email Auth (magic link)
4. Create a `progress` table with columns:
   - `id` (UUID, primary key)
   - `user_id` (UUID, foreign key to auth.users)
   - `progress_data` (JSONB)
   - `updated_at` (timestamp)
5. Add your Supabase URL and anon key to `.env.local`:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

## Milestone 5: Full Track B Content (Coming Soon)

Complete Python for Side-Channel Analysis track with:
- Power trace generation
- SPA (Simple Power Analysis)
- CPA (Correlation Power Analysis)
- TVLA (t-test leakage detection)
- DFA (Differential Fault Analysis)

## Milestone 6: Additional Features (Coming Soon)

- Quiz and flashcard interfaces
- Remaining track stubs (C, Assembly, Networking, etc.)
- Enhanced portfolio page
- Comprehensive testing

## Project Structure

```
hw-sec-trainer/
├── public/              # Static assets (PWA icons)
├── src/
│   ├── components/      # React components (Tracks, Lesson, Settings, Portfolio)
│   ├── data/           # Track and lesson data
│   ├── types/          # TypeScript type definitions
│   ├── utils/          # Utility functions (progress, storage)
│   ├── workers/        # Web Workers (Pyodide runner)
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles + Tailwind
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.ts      # Vite + PWA configuration
├── tailwind.config.js  # TailwindCSS configuration
└── tsconfig.json       # TypeScript configuration
```

## Adding New Lessons

Lessons are defined in `src/data/tracks.ts`. Each lesson has:
- `id`: Unique number within track
- `title`: Display name
- `type`: 'python', 'quiz', or 'flashcard'
- `content`: Markdown-formatted lesson text
- `starterCode`: Initial code for Python exercises
- `tests`: Array of test expressions to evaluate
- `hints`: Array of hint strings
- `solution`: Reference solution code

## License

Personal learning project. Not for commercial use.
