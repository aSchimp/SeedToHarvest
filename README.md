# Seed to Harvest

A cross-platform mobile app for crop records — designed with the organic farmer in mind.

## Tech Stack

- **React Native** with **Expo SDK 55**
- **TypeScript** with strict mode
- **Expo Router** for file-based navigation
- **Drizzle ORM** + **expo-sqlite** for local-first offline storage
- **Zod** for form validation

## Features

- Crop & cultivar tracking (annual, biennial, perennial)
- Planting records with pot-on & transplant parent-child chains
- Harvest, input, sales & miscellaneous record tracking
- Field management & field activity records
- Multi-year growing season support
- Photo attachments on planting, harvest & field records
- Full-text search across all records
- Dashboard with season statistics
- Report generation with PDF export
- JSON backup & restore with auto-backup support
- Works completely offline

## Getting Started

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS), or press `i` for iOS simulator / `a` for Android emulator.

## Project Structure

```
src/
  app/          # Expo Router screens (file-based routing)
    (tabs)/     # Bottom tab navigator (Home, Crops, Fields, Reports, Settings)
    crop/       # Crop detail & planting records
    planting/   # Planting CRUD, pot-on, transplant, history
    harvest/    # Harvest record CRUD
    input/      # Input record CRUD
    sales/      # Sales record CRUD
    misc/       # Misc record CRUD
    field/      # Field CRUD
    field-record/ # Field record CRUD
    season/     # Growing season management
  db/           # Drizzle schema, database client, seed data
  hooks/        # React hooks for data access & season context
  components/   # Reusable UI components
  utils/        # Validation, search, backup, reports, planting operations
  constants/    # Crop type & planting type enums
  types/        # TypeScript type definitions
```

## License

Copyright (c) 2012-2013 Alex Schimp

Licensed under the [GPL-2.0 license](http://opensource.org/licenses/GPL-2.0).
