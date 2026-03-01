# Job Portal Website Plan

## 1. Project Overview
- **Project Name**: JobHub - Job Portal Website
- **Type**: Single-page web application
- **Core Functionality**: A job portal where users can browse job listings, search for jobs, view job details, and apply for positions
- **Target Users**: Job seekers and recruiters

## 2. UI/UX Specification

### Layout Structure
- **Header**: Logo, Navigation menu (Home, Jobs, Companies, About, Contact), Login/Signup buttons
- **Hero Section**: Search bar with job title, location, and category filters
- **Featured Jobs Section**: Grid of job cards showing recent openings
- **Categories Section**: Job categories with icons and job counts
- **Top Companies Section**: Company logos and info
- **Footer**: Links, social media, newsletter signup

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

### Visual Design
- **Color Palette**:
  - Primary: #2563eb (Blue)
  - Secondary: #1e293b (Dark slate)
  - Accent: #10b981 (Green)
  - Background: #f8fafc (Light gray)
  - White: #ffffff
  - Text Primary: #1e293b
  - Text Secondary: #64748b

- **Typography**:
  - Headings: 'Poppins', sans-serif
  - Body: 'Inter', sans-serif
  - Font sizes: H1: 48px, H2: 36px, H3: 24px, Body: 16px, Small: 14px

- **Spacing**: 8px base unit (0.5rem)

- **Visual Effects**:
  - Card shadows: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
  - Hover transitions: 0.3s ease
  - Button hover: scale(1.02) with color change

### Components
1. **Job Card**: Company logo, job title, company name, location, job type, salary range, posted date, apply button
2. **Search Bar**: Input fields with search icon, dropdowns for filters
3. **Category Card**: Icon, category name, job count
4. **Company Card**: Logo, name, open positions count
5. **Modal**: Job application form
6. **Navigation**: Sticky header with hover effects

## 3. Functionality Specification

### Core Features
1. **Job Search**: Filter jobs by title, location, category
2. **Job Categories**: Display job categories with counts
3. **Featured Jobs**: Show latest job postings
4. **Job Details Modal**: View full job description
5. **Application Form**: Submit job application (client-side)
6. **Job Type Filtering**: Full-time, Part-time, Remote, Contract
7. **Company Directory**: List of featured companies

### User Interactions
- Click job card to view details in modal
- Search input updates job listings in real-time
- Filter by job type
- Submit application form with validation

### Data Handling
- Mock job data stored in JavaScript array
- LocalStorage for saving applied jobs (optional)

## 4. File Structure
- Day-6/index.html
- Day-6/style.css
- Day-6/script.js

## 5. Acceptance Criteria
- [x] Header with navigation displays correctly
- [x] Hero section with search bar is functional
- [x] Job cards display with all required information
- [x] Search filters jobs by title
- [x] Job type filter works
- [x] Job details modal opens on card click
- [x] Application form validates inputs
- [x] Responsive on mobile, tablet, desktop
- [x] Smooth hover animations on interactive elements
