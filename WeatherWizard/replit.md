# Weather Dashboard Application

## Overview

This is a full-stack weather dashboard application built with React (frontend) and Express.js (backend). The application allows users to search for weather information by city, view current weather conditions and 5-day forecasts, and manage favorite cities. The app integrates with the OpenWeatherMap API to fetch real-time weather data.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Build Tool**: Vite for fast development and optimized builds
- **UI Components**: Extensive use of Radix UI primitives through shadcn/ui

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Session Management**: Designed to support user sessions (with connect-pg-simple)
- **API Proxy**: Acts as a proxy to OpenWeatherMap API
- **Development**: Uses in-memory storage fallback for development

## Key Components

### Frontend Components
- **WeatherDashboard**: Main dashboard page component
- **WeatherSearch**: City search functionality with location-based search
- **CurrentWeather**: Displays current weather conditions with detailed metrics
- **WeatherForecast**: Shows 5-day weather forecast
- **FavoriteCities**: Manages user's favorite cities list

### Backend Components
- **Storage Layer**: Abstracted storage interface with both in-memory and database implementations
- **API Routes**: Weather data proxy endpoints and favorite cities management
- **Database Schema**: User management and favorite cities storage

### Database Schema
```sql
users table:
- id (serial, primary key)
- username (text, unique)
- password (text)

favorite_cities table:
- id (serial, primary key)
- user_id (integer, foreign key)
- city_name (text)
- country (text)
- lat (real)
- lon (real)
- created_at (timestamp)
```

## Data Flow

1. **Weather Search**: User enters city name → Frontend calls backend API → Backend proxies request to OpenWeatherMap API → Weather data returned to frontend
2. **Favorites Management**: User adds/removes favorites → Data stored in localStorage (client-side) and database (when user system is active)
3. **Current Location**: User requests location-based weather → Browser geolocation API → Coordinates sent to weather API

## External Dependencies

### APIs
- **OpenWeatherMap API**: Primary weather data source
  - Current weather endpoint: `/data/2.5/weather`
  - 5-day forecast endpoint: `/data/2.5/forecast`
  - Requires API key configuration

### Database
- **PostgreSQL**: Primary database for production
- **Neon Database**: Serverless PostgreSQL provider (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database operations

### Key Libraries
- **UI Framework**: React with shadcn/ui components
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React icons
- **Date Handling**: date-fns for date formatting
- **HTTP Client**: Built-in fetch with custom query client

## Deployment Strategy

### Development
- **Environment**: Node.js 20 with Replit environment
- **Development Server**: Vite dev server with Express backend
- **Hot Reload**: Vite HMR for frontend, tsx for backend
- **Port Configuration**: Development on port 5000

### Production Build
- **Frontend**: Vite build process outputs to `dist/public`
- **Backend**: esbuild bundles server code to `dist/index.js`
- **Database**: Drizzle migrations for schema management
- **Deployment**: Replit autoscale deployment target

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string
- `OPENWEATHER_API_KEY` or `OPENWEATHERMAP_API_KEY`: OpenWeatherMap API key
- `NODE_ENV`: Environment mode (development/production)

## Changelog

```
Changelog:
- June 16, 2025. Initial setup
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```