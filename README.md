# 🇲🇾 Malaysian Projects Dashboard

A modern, interactive dashboard for tracking machinery and construction projects across Malaysian states.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## 🌟 Features

### Core Functionality
✅ **Interactive Map** - Click Malaysian states to filter projects
✅ **Project Search** - Search by name, location, contractor, description
✅ **Advanced Filters** - Type, status, state, budget range, date range
✅ **Export Data** - Download as CSV or JSON
✅ **Project Details** - Full detail pages with timeline
✅ **Responsive Design** - Works on mobile, tablet, desktop

### Sample Data
- 20 projects across 10 states
- Mix of machinery and construction projects
- Various statuses (planning, ongoing, completed)

## 🚀 Quick Start

```bash
cd malaysia-projects
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📖 How to Use

1. **Browse Projects** - View all projects on the dashboard
2. **Search** - Use the search bar to find specific projects
3. **Filter** - Click "Filters" to narrow by type, status, budget, date
4. **Click States** - Click any state on the map to filter by location
5. **View Details** - Click a project card to see full information
6. **Export** - Click "Export" to download filtered results

## 📁 Project Structure

```
malaysia-projects/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page with map + filters
│   ├── layout.tsx         # Root layout
│   └── projects/[id]/     # Dynamic project pages
├── components/            # React components
│   ├── map/              # Map components
│   ├── projects/         # Project components
│   ├── layout/           # Layout components
│   └── shared/           # Shared UI components
├── lib/                   # Utilities and data
│   ├── data/             # Mock project data
│   ├── types/            # TypeScript types
│   └── utils/            # Helper functions
└── public/               # Static assets
```

## 🔧 Configuration

### Adding New Projects

Edit `lib/data/projects.ts`:

```typescript
{
  id: 'new-001',
  name: 'New Project Name',
  type: 'construction',  // or 'machinery'
  state: 'SGR',          // State code
  location: 'Kuala Lumpur',
  description: 'Project description...',
  startDate: '2024-01-01',
  status: 'ongoing',     // 'planning' | 'ongoing' | 'completed'
  budget: 50000000,
  contractor: 'Company Name'
}
```

### Malaysian States Covered

| Code | State | Region |
|------|-------|--------|
| PLS | Perlis | Peninsular |
| KDH | Kedah | Peninsular |
| PNG | Penang | Peninsular |
| PRK | Perak | Peninsular |
| SGR | Selangor | Peninsular |
| WP | Federal Territories | Peninsular |
| NSN | Negeri Sembilan | Peninsular |
| MLK | Melaka | Peninsular |
| KTN | Kelantan | Peninsular |
| TRG | Terengganu | Peninsular |
| PHG | Pahang | Peninsular |
| JHR | Johor | Peninsular |
| SBH | Sabah | East Malaysia |
| SWK | Sarawak | East Malaysia |

## 🎯 Future Enhancements

### Backend (To-Do)
- [ ] PostgreSQL + Prisma database
- [ ] API routes for CRUD operations
- [ ] User authentication
- [ ] Admin panel

### Features (To-Do)
- [ ] Real project images
- [ ] PDF export with charts
- [ ] Analytics dashboard
- [ ] Email notifications
- [ ] Comment system

### Map Improvements (To-Do)
- [ ] GeoJSON Malaysia map (pixel-perfect accuracy)
- [ ] Mapbox/Leaflet integration
- [ ] Zoom and pan
- [ ] Satellite view

## 📊 Data Export

**CSV Format**: Spreadsheet-compatible with all project fields
**JSON Format**: Programmatic access to project data
**Filename**: Auto-timestamped (e.g., `malaysian-projects-2025-12-09.csv`)

## 🎨 Color Scheme

- **Primary**: Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Background**: Gradient Slate/Blue

## 📝 Build & Deploy

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint
npm run lint
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is for demonstration purposes.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

Generated with [Claude Code](https://claude.com/claude-code) 🤖
