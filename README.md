# Water Treatment Sensor Readings Dashboard

A Next.js 15.3.4 application that displays real-time sensor readings from PostgreSQL database.

## Features

- Real-time sensor data display
- Responsive table layout
- Data sorted by timestamp (descending)
- Refresh functionality
- Gray color scheme UI
- Error handling and loading states

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database

The app connects to a PostgreSQL database with the following table structure:
- `sensor_readings` table with columns: id, timestamp, reading_type, reading_value, device_id, building_id, unit, register_address, plc_address, category, success, error_message

## API Routes

- `GET /api/sensor-readings` - Fetches all sensor readings in descending order by timestamp

## Environment

The database connection is configured directly in the code for this demo. In production, use environment variables.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
