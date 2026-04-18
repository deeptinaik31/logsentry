# 🏗️ System Design

## Summary
LogSentry - AI-Driven System Log Analyzer. A web interface for a Python-based tool that parses large Linux system logs, detects anomalies, identifies failure patterns (OOM, crashes), and generates structured reports.

## 🔐 Authentication Decision
- **Needs Auth:** Yes ✅
- **Reasoning:** System logs contain sensitive infrastructure data. Access must be restricted to authorized personnel (sysadmins, devops) to prevent exposure of system vulnerabilities or architecture details.

## 🎲 Design DNA
- **Seed:** wvb7bd50
- **Layout:** Scroll Narrative - Full-screen chapters that tell a story as you scroll. Each viewport is a complete thought. Like Apple product pages.
- **Color Mood:** Gradient-rich with smooth transitions
- **Primary Color:** #4A1ACB
- **Color Palette:** #6B871E, #7DA11E, #C81BAA, #CE1A5E, #D32719
- **Animation:** Smooth page transitions

## Key Features
- Log file upload and parsing
- Anomaly detection (OOM, crashes, disk failures)
- Pattern recognition for failure classification
- Structured failure report generation
- Severity level classification
- Dashboard for log analysis metrics

## Models
📦 **User** → `src/models/User.ts`
   Fields: name: String, email: String, passwordHash: String, role: String (admin, analyst)
📦 **LogAnalysis** → `src/models/LogAnalysis.ts`
   Fields: filename: String, uploadDate: Date, uploadedBy: ObjectId(User), status: String (pending, processing, completed, failed), totalLines: Number, anomaliesFound: Number, criticalErrors: Number, warnings: Number
📦 **LogEntry** → `src/models/LogEntry.ts`
   Fields: analysisId: ObjectId(LogAnalysis), timestamp: Date, severity: String (INFO, WARNING, ERROR, CRITICAL), message: String, patternCategory: String (OOM, SERVICE_CRASH, DISK_FAILURE, OTHER), rawLine: String

## API Routes
🔗 **POST** `/api/auth/login` → `src/app/api/auth/login/route.ts`
   Authenticate user
🔗 **POST** `/api/auth/register` → `src/app/api/auth/register/route.ts`
   Register new user
🔗 **GET** `/api/auth/me` → `src/app/api/auth/me/route.ts`
   Get current user session
🔗 **POST** `/api/auth/logout` → `src/app/api/auth/logout/route.ts`
   End user session
🔗 **GET** `/api/analyses` → `src/app/api/analyses/route.ts`
   List all log analyses
🔗 **POST** `/api/analyses` → `src/app/api/analyses/route.ts`
   Upload a new log file for analysis
🔗 **GET** `/api/analyses/[id]` → `src/app/api/analyses/[id]/route.ts`
   Get specific analysis details and summary
🔗 **DELETE** `/api/analyses/[id]` → `src/app/api/analyses/[id]/route.ts`
   Delete an analysis
🔗 **GET** `/api/analyses/[id]/entries` → `src/app/api/analyses/[id]/entries/route.ts`
   Get parsed log entries for an analysis with filtering
🔗 **GET** `/api/dashboard/stats` → `src/app/api/dashboard/stats/route.ts`
   Get aggregated stats for dashboard

## Pages
📄 `/` → `src/app/page.tsx` 🌐 Public
   Landing page highlighting the AI-driven log analysis capabilities
   ⚡ **MUST IMPLEMENT CRUD**: READ (forms, modals, buttons)
📄 `/login` → `src/app/login/page.tsx` 🌐 Public
   User login
   🔗 **MUST FETCH FROM**: /api/auth/login
   ⚡ **MUST IMPLEMENT CRUD**: CREATE (forms, modals, buttons)
📄 `/register` → `src/app/register/page.tsx` 🌐 Public
   User registration
   🔗 **MUST FETCH FROM**: /api/auth/register
   ⚡ **MUST IMPLEMENT CRUD**: CREATE (forms, modals, buttons)
📄 `/dashboard` → `src/app/dashboard/page.tsx` 🔒 **PROTECTED** (user only)
   Main dashboard showing recent analyses and system-wide stats
   ⚠️ **MUST WRAP WITH AUTH CHECK**: Redirect to /login if not authenticated
   🔗 **MUST FETCH FROM**: /api/dashboard/stats, /api/analyses
   ⚡ **MUST IMPLEMENT CRUD**: READ, DELETE (forms, modals, buttons)
📄 `/upload` → `src/app/upload/page.tsx` 🔒 **PROTECTED** (user only)
   Interface to upload new log files
   ⚠️ **MUST WRAP WITH AUTH CHECK**: Redirect to /login if not authenticated
   🔗 **MUST FETCH FROM**: /api/analyses
   ⚡ **MUST IMPLEMENT CRUD**: CREATE (forms, modals, buttons)
📄 `/analysis/[id]` → `src/app/analysis/[id]/page.tsx` 🔒 **PROTECTED** (user only)
   Detailed view of a specific log analysis, showing anomalies and structured reports
   ⚠️ **MUST WRAP WITH AUTH CHECK**: Redirect to /login if not authenticated
   🔗 **MUST FETCH FROM**: /api/analyses/[id], /api/analyses/[id]/entries
   ⚡ **MUST IMPLEMENT CRUD**: READ (forms, modals, buttons)

## 🔐 Authentication System (AI-Decided)
- **AuthProvider:** `src/contexts/AuthContext.tsx`
- **useAuth Hook:** `src/hooks/useAuth.ts`
- **Protected Wrapper:** `src/components/ProtectedRoute.tsx`
- **Middleware:** `src/middleware.ts`

⚠️ **IMPORTANT**: All protected pages (marked with 🔒) MUST:
1. Import useAuth hook and check authentication state
2. Redirect to /login if user is not authenticated
3. Show loading state while checking auth
4. Check user role if requiredRole is specified

## Components
🧩 **Navbar** → `src/components/Navbar.tsx`
   Main navigation
   🔗 **MUST FETCH FROM**: /api/auth/logout
🧩 **LogUploader** → `src/components/LogUploader.tsx`
   Drag and drop zone for log files
   🔗 **MUST FETCH FROM**: /api/analyses
🧩 **SeverityBadge** → `src/components/SeverityBadge.tsx`
   Colored badge indicating log severity (INFO, WARNING, ERROR, CRITICAL)
🧩 **AnomalyChart** → `src/components/AnomalyChart.tsx`
   Visual representation of detected anomalies over time
🧩 **LogViewer** → `src/components/LogViewer.tsx`
   Terminal-like or structured table view of parsed log entries
🧩 **StatCard** → `src/components/StatCard.tsx`
   Dashboard card for key metrics

## 🎨 Layout Approach
Scroll Narrative - Full-screen chapters that tell a story as you scroll. Each viewport is a complete thought. Like Apple product pages.

## 🎯 UI Building Prompt
Implement a premium, data-dense UI for log analysis. Cards MUST have `border border-gray-200 rounded-xl shadow-sm hover:shadow-lg` to create depth. Use `border-l-4 border-[#4A1ACB]` for highlighting active log entries or critical alerts. Buttons require `shadow-sm shadow-[#4A1ACB]/25 hover:-translate-y-1 hover:shadow-md transition-all duration-300`. Inputs and search bars need `border border-gray-300 focus:border-[#4A1ACB] focus:ring-2 focus:ring-[#4A1ACB]/20`. Use severity badges with colors from the palette: `#D32719` for critical, `#C81BAA` for warnings, `#6B871E` for info. Tables must be `border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100` with `hover:bg-gray-50` on rows.

## 🏠 Landing Page Content Areas (6 areas)
1. **Hero Section**
   Headline: 'AI-Driven System Log Analyzer'. Subheadline: 'Detect anomalies, identify failure patterns, and generate structured reports in seconds.' CTA to Login/Register.
2. **Features**
   Grid of cards highlighting core capabilities: Pattern Recognition, Severity Classification, OOM Detection, Service Crash Analysis.
3. **How It Works**
   Step-by-step visual narrative: 1. Upload large Linux logs. 2. AI parses and categorizes. 3. Review structured failure reports.
4. **Value Proposition**
   Highlighting the significant reduction in manual log inspection time.
5. **Technical Details**
   Mentions of Python, Regex, Data Analysis, and Linux compatibility to build trust with technical users.
6. **Footer**
   Standard footer with links, copyright, and subtle branding.


## 🎨 COLOR CLASSES TO USE (from project color scheme):

### Primary Actions (buttons, links, CTAs):
```
bg-violet-800 text-white
hover:bg-violet-800/90
```

### Secondary Elements:
```
bg-lime-600 text-gray-900
bg-lime-600/10 text-lime-600  // subtle badges
```

### Accent (highlights, hover states):
```
bg-fuchsia-700 text-white
border-fuchsia-700
ring-fuchsia-700
```

### Backgrounds:
```
bg-white      // main background
bg-white            // cards, modals
bg-gray-100           // muted sections
bg-gray-100/50        // very subtle
```

### Text:
```
text-gray-900        // main text
text-gray-500   // secondary text, labels
```

### Borders:
```
border-gray-200
divide-gray-200
```

### Destructive (delete, danger):
```
bg-red-500 text-white
```

### Gradients:
```
bg-gradient-to-br from-violet-800/10 to-fuchsia-700/10
```
