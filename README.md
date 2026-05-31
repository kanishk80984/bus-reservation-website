# RoadWise Bus Reservation System

RoadWise is a full-stack bus reservation system built for a final-year college project with a professional booking-platform style UI.

## Tech Stack

- Frontend: React.js, Vite, Tailwind CSS, Context API
- Backend: Java 17, Spring Boot, Spring Security, JWT, Spring Data MongoDB
- Database: MongoDB
- API Documentation: Swagger UI / OpenAPI

## Folder Structure

```text
backend/
  src/main/java/com/busreservation/api/
    config/       Security, OpenAPI, seed data
    controller/   REST controllers
    dto/          Request/response DTOs
    exception/    Global exception handling
    model/        MongoDB document models
    repository/   Mongo repositories
    security/     JWT filter and token service
    service/      Business logic
frontend/
  src/
    components/   Layout and route guards
    context/      Auth and theme providers
    data/         Demo fallback data
    pages/        Home, search, booking, dashboard, admin
    services/     REST API client
docs/
  api.md          API reference
```

## Demo Credentials

- Admin: `admin@roadwise.com` / `Admin@123`
- User: `user@roadwise.com` / `User@123`

The frontend also has a local demo fallback so the UI can be explored even before MongoDB and the API are running.

## Run Backend

1. Start MongoDB locally.
2. From `backend`, run:

```bash
mvn spring-boot:run

..\maven\apache-maven-3.9.6\bin\mvn spring-boot:run

```

Optional environment variables:

```bash
MONGODB_URI=mongodb://localhost:27017/bus_reservation
JWT_SECRET=replace-with-a-long-production-secret
CORS_ORIGINS=http://localhost:5173
```

Swagger UI:

```text
http://localhost:8080/swagger-ui.html
```

## Run Frontend

From `frontend`:

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

## Key Features

- JWT login/register, protected user routes, role-based admin routes
- Home page with hero search, offers, popular routes, testimonials
- Bus search with AC, seat type, price, departure, and sort filters
- Bus details with amenities, ratings, reviews, availability
- Interactive seat selection with green/red/blue status states
- Passenger form, mock UPI/card/net banking payment, success page
- Unique booking IDs, local fallback booking persistence, PDF ticket download
- User dashboard with profile, trips, ticket downloads, search history
- Admin dashboard with metrics, charts, bus management, bookings, reports
- Dark mode, responsive layout, toast notifications, loading-friendly structure

## MongoDB Collections

- `users`
- `buses`
- `bookings`
- `payments`

Seed data is inserted automatically on the first backend start.
