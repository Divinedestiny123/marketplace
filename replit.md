# Replit Agent Guide

## Overview

YourMarketplace (LocalMarket) is a local buy/sell/negotiate marketplace mobile application built with Expo (React Native) on the frontend and Express.js on the backend. Users can browse products, chat with sellers, negotiate prices, manage orders, and list items for sale. The app supports authentication (login/signup/guest browsing), favorites, notifications, dark/light theme, and location-based features.

Currently the app uses **mock data** (`data/mockData.ts`) for products, conversations, orders, etc. The backend server has a basic Express setup with route registration but minimal API routes implemented. The database schema (Drizzle + PostgreSQL) currently only defines a `users` table, while the server storage layer uses an in-memory implementation (`MemStorage`).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (Expo / React Native)

- **Framework**: Expo SDK 54 with React Native 0.81, targeting iOS, Android, and Web
- **Routing**: `expo-router` v6 with file-based routing. The `app/` directory defines all screens. Tab navigation lives in `app/(tabs)/` with 5 tabs: Home, Explore, Messages, Sell, and Profile
- **State Management**: React Context API for app-wide state:
  - `AuthContext` — authentication state (login, signup, guest mode, user profile)
  - `ThemeContext` — light/dark/system theme with persistence via AsyncStorage
  - `FavoritesContext` — favorited product IDs with AsyncStorage persistence
  - `NotificationsContext` — in-app notifications with read/unread state
- **Data Fetching**: TanStack React Query (`@tanstack/react-query`) is set up with a custom `apiRequest` helper in `lib/query-client.ts` that points to the Express backend, but most data currently comes from mock data
- **UI Libraries**: `expo-image`, `expo-blur`, `expo-linear-gradient`, `expo-haptics`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-keyboard-controller`
- **Fonts**: Inter (400, 500, 600, 700) via `@expo-google-fonts/inter`
- **Styling**: React Native `StyleSheet.create` with dynamic colors from ThemeContext. No CSS-in-JS library — all styles are inline or in component-level stylesheets

### Backend (Express.js)

- **Runtime**: Node.js with TypeScript (compiled via `tsx` in dev, `esbuild` for production)
- **Server**: Express v5 with CORS configured for Replit domains and localhost
- **Routes**: Defined in `server/routes.ts` — currently minimal, placeholder for `/api` routes
- **Storage**: `server/storage.ts` defines an `IStorage` interface and `MemStorage` in-memory implementation. This is a placeholder to be replaced with database-backed storage
- **Static serving**: In production, the server serves the Expo web build from `dist/` directory
- **Build process**: `scripts/build.js` handles the Expo static web build for deployment

### Database

- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` — currently only a `users` table with `id`, `username`, `password`
- **Validation**: `drizzle-zod` generates Zod schemas from Drizzle table definitions
- **Config**: `drizzle.config.ts` reads `DATABASE_URL` environment variable
- **Migrations**: Output to `./migrations` directory via `drizzle-kit push`

### Shared Code

- The `shared/` directory contains code shared between frontend and backend (currently just `schema.ts`)
- Path aliases: `@/*` maps to project root, `@shared/*` maps to `./shared/*`

### Key Design Decisions

1. **Mock data vs. real API**: The app is currently wired with mock data in `data/mockData.ts`. The API client infrastructure exists (`lib/query-client.ts`) but routes need to be built out on the server and connected on the client
2. **AsyncStorage for local persistence**: Auth state, theme, favorites, notifications, and payment methods all persist to AsyncStorage. This will likely need to migrate to server-side storage as real auth is implemented
3. **Context over Redux**: Simple Context API was chosen over Redux/Zustand for state management — sufficient for the current scope
4. **File-based routing**: Expo Router provides Next.js-style file-based routing, with dynamic routes like `product/[id].tsx` and `chat/[id].tsx`

## External Dependencies

- **PostgreSQL**: Required via `DATABASE_URL` environment variable. Used with Drizzle ORM for data persistence
- **Expo Services**: The app uses various Expo SDK modules but no Expo cloud services (EAS) are configured
- **No external APIs currently**: No third-party payment processors, maps APIs, or auth services are integrated yet — all functionality is mocked
- **Key npm packages**: `express` (server), `drizzle-orm` + `pg` (database), `expo-router` (routing), `@tanstack/react-query` (data fetching), `expo-image-picker` (photo uploads), `expo-location` (geolocation), `expo-secure-store` (secure storage)