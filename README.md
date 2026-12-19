<p align="center">
  <a href="#seat-12"><img width="100%" src=".github/readme/cover.svg" alt="Godavari Travels · Check seat 12"></a>
</p>

<p align="center">
  <a href="#seat-12">Seat 12</a> &nbsp; · &nbsp; <a href="server/data/defaultBuses.js">Route data</a> &nbsp; · &nbsp; <a href="#run-locally">Run locally</a> &nbsp; · &nbsp; <a href="#api-guide">API guide</a>
</p>

**Godavari Travels** is a bus reservation demo built with React, Vite, Express and MongoDB. Search a route, pick seats, then follow a booking through payment review and cancellation.

## Seat 12

**Chennai → Bangalore** &nbsp; · &nbsp; SRS Travels &nbsp; · &nbsp; `B002` &nbsp; · &nbsp; 22:30

An existing booking includes seat 12. A second passenger requests that seat on the same bus and date. Pick the status of the **first** booking to see how the [availability check](server/src/routes/api.js#L164-L185) responds.

<details>
<summary><strong>PendingApproval</strong> · The payment reference is still under review</summary>

**Seat 12 is held.** The query includes pending bookings, so the next customer must pick a different seat. Try the same number on a different date to see why the date is part of the lookup.

</details>

<details>
<summary><strong>Active</strong> · The first booking is confirmed</summary>

**Seat 12 is occupied.** The server compares seat numbers with existing bookings. Even one overlap blocks a request for seats 12 and 13 together.

</details>

<details>
<summary><strong>Cancelled</strong> · The passenger changes plans</summary>

**This booking releases seat 12.** The passenger can request it again if no other active or pending reservation holds it. This check happens before writing the booking. Simultaneous submissions still need separate concurrency testing.

</details>

## Run locally

Use Node.js 22.12+ with npm and a local or hosted MongoDB test database.

```sh
git clone https://github.com/Kalyan-23/BusReservationSystem.git
cd BusReservationSystem
npm run install:all
```

Copy [server/.env.example](server/.env.example) to `server/.env`. Set `MONGODB_URI`, `CLIENT_ORIGIN`, `JWT_SECRET`, `ADMIN_PASSWORD` and `ADMIN_CODE` for your local environment. Keep credentials out of Git.

From the repository root, run `npm run dev`. To start just one side, use `npm run client` or `npm run server`.

| Local address | What to check |
| --- | --- |
| `http://localhost:5173` | Search Chennai to Bangalore and look for the 22:30 departure |
| `http://localhost:5000/api/health` | Check database state and record counts |

The [startup seeder](server/src/seed.js) loads the [example timetable](server/data/defaultBuses.js) only when the buses collection is empty. Use fictional passenger details and test references. The UTR lookup checks for an existing payment reference. It cannot confirm a bank transfer.

## API guide

<details>
<summary><strong>Expand the endpoint map</strong></summary>

All paths below use the `/api` prefix. The [Express router](server/src/routes/api.js) uses JWT authentication for booking creation, status changes and the current account.

| Task | Method and path |
| --- | --- |
| System status | `GET /health` · `GET /stats` · `GET /snapshot` |
| Accounts | `POST /auth/register` · `POST /auth/login` · `POST /auth/admin-login` · `GET /auth/me` |
| Booking | `POST /bookings` · `PATCH /bookings/:id/status` |
| Reference check | `GET /payments/utr/:utr` |

[React entry point](client/src/App.jsx) · [Client behaviour](client/src/legacyApp.js) · [Booking schema](server/src/models/Booking.js) · [API startup](server/src/index.js)

</details>

Built by [Kalyan](https://github.com/Kalyan-23).
