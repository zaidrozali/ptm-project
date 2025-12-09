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

### User Interface
1. **Browse Projects** - View all projects on the dashboard
2. **Search** - Use the search bar to find specific projects
3. **Filter** - Click "Filters" to narrow by type, status, budget, date
4. **Click States** - Click any state on the map to filter by location
5. **View Details** - Click a project card to see full information
6. **Export** - Click "Export" to download filtered results as CSV/JSON

### Admin Panel
1. **Access Admin** - Click "Admin" button in navbar or visit `/admin`
2. **Add Project** - Click "Add Project" to create new entries
3. **Edit Project** - Click edit icon to modify existing projects
4. **Delete Project** - Click trash icon to remove projects
5. **All changes are saved to the database instantly**

### Database Management
```bash
# Seed database with sample data
npx prisma db seed

# View database in Prisma Studio
npx prisma studio

# Create new migration after schema changes
npx prisma migrate dev --name your_migration_name
```

## 📁 Project Structure

```
malaysia-projects/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Home page with map + filters
│   ├── layout.tsx           # Root layout
│   ├── admin/               # Admin panel
│   │   └── page.tsx         # CRUD operations interface
│   ├── projects/[id]/       # Dynamic project pages
│   └── api/                 # API routes
│       └── projects/        # Project endpoints
│           ├── route.ts     # GET (all), POST
│           ├── [id]/        # Single project operations
│           │   └── route.ts # GET, PUT, DELETE
│           └── stats/       # Statistics endpoint
│               └── route.ts
├── components/              # React components
│   ├── map/                # Map components
│   ├── projects/           # Project components
│   ├── layout/             # Layout components
│   └── shared/             # Shared UI components
├── lib/                     # Utilities and data
│   ├── data/               # Reference data (states, map paths)
│   ├── types/              # TypeScript types
│   ├── utils/              # Helper functions
│   └── prisma.ts           # Prisma client instance
├── prisma/                  # Database files
│   ├── schema.prisma       # Database schema
│   ├── migrations/         # Database migrations
│   ├── seed.ts             # Database seeding script
│   └── dev.db              # SQLite database file
└── public/                  # Static assets
```

## 🔧 Configuration

### Adding New Projects

**Via Admin Panel (Recommended):**
1. Visit [http://localhost:3000/admin](http://localhost:3000/admin)
2. Click "Add Project" button
3. Fill in the form with project details
4. Click "Create" to save to database

**Via Database Seed:**
Edit `prisma/seed.ts` and run:
```bash
npx prisma db seed
```

**Via API:**
```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Project",
    "type": "construction",
    "state": "SGR",
    "location": "Kuala Lumpur",
    "description": "Project description",
    "startDate": "2024-01-01",
    "status": "ongoing",
    "budget": 50000000,
    "contractor": "Company Name"
  }'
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

## 🎯 Backend & Database

### Implemented ✅
- ✅ **SQLite Database** - Prisma ORM with SQLite (easily switchable to PostgreSQL)
- ✅ **API Routes** - Full REST API for CRUD operations
- ✅ **Admin Panel** - Complete project management interface at `/admin`
- ✅ **Database Seeding** - 20 sample projects across Malaysian states

### API Endpoints
- `GET /api/projects` - Fetch all projects with optional filtering
- `GET /api/projects/[id]` - Get single project
- `POST /api/projects` - Create new project
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project
- `GET /api/projects/stats` - Get project statistics

### Future Enhancements
- [ ] User authentication & authorization
- [ ] PostgreSQL for production
- [ ] Real project images upload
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

# Database operations
npx prisma migrate dev        # Run migrations
npx prisma db seed           # Seed database
npx prisma studio            # Open database GUI

# Production build
npm run build

# Start production server
npm start

# Lint
npm run lint
```

## 🗄️ Database Information

The application uses **SQLite** for development (via Prisma ORM). The database file is located at `prisma/dev.db`.

### Switching to PostgreSQL

To use PostgreSQL in production:

1. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. Update `.env`:
```
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

3. Run migration:
```bash
npx prisma migrate dev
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
