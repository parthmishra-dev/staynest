# StayNest

![CI](https://github.com/parthmishra-dev/staynest/actions/workflows/ci.yml/badge.svg)

![StayNest home page](docs/screenshots/home.png)

A full-stack property listing web application built with Node.js, Express, MongoDB and EJS. Users can sign up, log in, create and manage property listings with images, view listing locations on a map, and leave reviews.

![StayNest listing page](docs/screenshots/listing.png)

> Live demo: not deployed yet — it needs MongoDB, Cloudinary and Mapbox credentials, so no public demo link is claimed.

## Features

- User authentication (sign up / log in / log out) with Passport.js and sessions
- Create, edit and delete property listings (only the listing owner can modify their listing)
- Image uploads for listings using Multer and Cloudinary
- Listing location geocoding and map display with Mapbox
- Reviews and ratings on listings (only the review author can delete their review)
- Server-side validation with Joi and custom error handling
- Flash messages for user feedback
- MVC architecture: models, views, controllers and routes

## Architecture

```text
Browser (EJS views + public assets)
        |
Express app (app.js) -> routes/ -> controllers/ -> models/ (Mongoose) -> MongoDB
        |-> Passport.js sessions (auth) + owner/author checks in middleware.js
        |-> Multer + Cloudinary (listing images, cloudconfig.js)
        |-> Mapbox SDK (geocoding + maps)
        |-> Joi schema.js (server-side validation)
```

| Folder | Responsibility |
| --- | --- |
| `routes/` | URL routing for listings, reviews and users |
| `controllers/` | Request handling / business logic |
| `models/` | Mongoose schemas (listing, review, user) |
| `views/` | EJS templates with ejs-mate layouts |
| `public/` | Static CSS/JS |
| `utils/` | Helpers such as custom error handling |
| `init/` | Database seed data |
| `test/` | Tests run in CI |

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Templating:** EJS with ejs-mate layouts
- **Authentication:** Passport.js (local strategy), express-session
- **Image storage:** Cloudinary via multer-storage-cloudinary
- **Maps:** Mapbox SDK
- **Validation:** Joi
- **CI:** GitHub Actions

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB running locally (default: `mongodb://127.0.0.1:27017`) or an Atlas URI
- A Cloudinary account (for image uploads)
- A Mapbox account (for maps)

```bash
git clone https://github.com/parthmishra-dev/staynest.git
cd staynest
npm install
cp .env.example .env   # fill in MongoDB, Cloudinary, Mapbox and session values; never commit .env
node init/index.js     # optional: seed sample listings
node app.js
```

Then open http://localhost:8080 (or the port configured in your environment).

## Author

Parth Mishra — https://github.com/parthmishra-dev
