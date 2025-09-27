# TickTock - Timesheet Management App

A modern SaaS-style timesheet management application built with Next.js 15, TypeScript, and TailwindCSS.

## Features

- **Authentication**: Secure login with next-auth and dummy user data
- **Dashboard**: Clean table view of timesheet entries with filtering and sorting
- **Timesheet Management**: Add, edit, and view timesheet entries
- **Responsive Design**: Mobile-first responsive layout
- **Form Validation**: Client-side validation with error handling
- **Status Management**: Track completed, incomplete, and missing timesheets

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Authentication**: NextAuth.js
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd ticktock-app
```

2. Install dependencies:

```bash
pnpm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
```

4. Run the development server:

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   ├── timesheets/
│   │   └── projects/
│   ├── dashboard/
│   ├── login/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AddEntryModal.tsx
│   ├── StatusBadge.tsx
│   └── TimesheetTable.tsx
├── lib/
│   ├── auth.ts
│   └── mockData.ts
└── types/
    └── index.ts
```

## Authentication

The app includes dummy authentication with the following test accounts:

- **Email**: john@example.com
- **Password**: password

- **Email**: admin@example.com
- **Password**: password

## API Endpoints

### Authentication

- `POST /api/auth/signin` - User login
- `POST /api/auth/signout` - User logout

### Timesheets

- `GET /api/timesheets` - Get all timesheets (with optional filtering)
- `POST /api/timesheets` - Create new timesheet entry
- `GET /api/timesheets/[id]` - Get specific timesheet
- `PUT /api/timesheets/[id]` - Update timesheet
- `DELETE /api/timesheets/[id]` - Delete timesheet

### Projects

- `GET /api/projects` - Get available projects and work types

## Features Overview

### Login Page

- Clean, modern design with two-column layout
- Email and password authentication
- Remember me functionality
- Responsive design (promotional section hidden on mobile)

### Dashboard

- Timesheet table with sortable columns
- Status badges (Completed, Incomplete, Missing)
- Filtering by date range and status
- Pagination controls
- Action buttons (View, Update, Create)

### Add Entry Modal

- Form validation with error handling
- Project and work type selection
- Hours input with increment/decrement controls
- Task description and notes fields
- Responsive modal design

## Status Definitions

- **Completed**: 40 hours logged by user
- **Incomplete**: Less than 40 hours logged by user
- **Missing**: No hours logged by user

## Development Notes

### Code Structure

- Modular component architecture
- TypeScript for type safety
- Reusable components with clear props interfaces
- Clean separation of concerns

### State Management

- React hooks for local state
- NextAuth for session management
- API routes for data fetching

### Styling

- TailwindCSS utility classes
- Responsive design patterns
- Consistent color scheme and typography
- Mobile-first approach

## Assumptions

1. **Authentication**: Using dummy data for demonstration purposes
2. **Data Storage**: Mock data in memory (not persistent)
3. **User Roles**: Single user type with basic permissions
4. **Time Tracking**: Standard 40-hour work week
5. **Date Handling**: Simplified date range filtering

## Future Enhancements

- Database integration (PostgreSQL/MongoDB)
- Real-time updates
- Advanced reporting
- Team management
- Export functionality
- Email notifications

## Time Spent

- **Setup & Configuration**: 5 minutes
- **Authentication**: 30 minutes
- **Dashboard & Table**: 20 minutes
- **Modal & Forms**: 5 minutes

**Total**: ~1 hour

## License

© 2024 tentwenty. All rights reserved.

# ticktock-app
# tentwenty
