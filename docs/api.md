# API Documentation

Base URL: `http://localhost:8080/api`

Swagger UI: `http://localhost:8080/swagger-ui.html`

## Authentication

### Register

`POST /auth/register`

```json
{
  "name": "Demo Traveller",
  "email": "user@example.com",
  "password": "User@123",
  "phone": "8888888888"
}
```

### Login

`POST /auth/login`

```json
{
  "email": "user@roadwise.com",
  "password": "User@123"
}
```

Returns a JWT token and user profile.

### Profile

- `GET /auth/me`
- `PATCH /auth/me`

Requires `Authorization: Bearer <token>`.

## Buses

- `GET /buses`
- `GET /buses?source=Bengaluru&destination=Chennai&date=2026-05-31`
- `GET /buses/{id}`

## Bookings

### Create Booking

`POST /bookings`

```json
{
  "busId": "mongo-bus-id",
  "seatNumbers": [5, 6],
  "passengers": [
    {
      "name": "Demo Traveller",
      "age": 21,
      "gender": "Male",
      "mobileNumber": "8888888888",
      "emailAddress": "user@roadwise.com"
    }
  ],
  "paymentMethod": "UPI"
}
```

### User Bookings

`GET /bookings/my`

### Cancel Booking

`PATCH /bookings/{bookingId}/cancel`

## Admin

Requires an admin JWT.

- `GET /admin/dashboard`
- `GET /admin/users`
- `PATCH /admin/users/{id}/block`
- `GET /admin/bookings`
- `PATCH /admin/bookings/{bookingId}/cancel`
- `POST /admin/buses`
- `PUT /admin/buses/{id}`
- `DELETE /admin/buses/{id}`
