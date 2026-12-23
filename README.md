# StayNest

A full-stack property listing web application built with Node.js, Express, MongoDB and EJS. Users can sign up, log in, create and manage property listings with images, view listing locations on a map, and leave reviews.

## Features

- User authentication (sign up / log in / log out) with Passport.js and sessions
- Create, edit and delete property listings (only the listing owner can modify their listing)
- Image uploads for listings using Multer and Cloudinary
- Listing location geocoding and map display with Mapbox
- Reviews and ratings on listings (only the review author can delete their review)
- Server-side validation with Joi and custom error handling
- Flash messages for user feedback
- MVC architecture: models, views, controllers and routes

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Templating:** EJS with ejs-mate layouts
- **Authentication:** Passport.js (local strategy), express-session
- **Image storage:** Cloudinary via multer-storage-cloudinary
- **Maps:** Mapbox SDK
- **Validation:** Joi

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB running locally (default: mongodb://127.0.0.1:27017)
- A Cloudinary account (for image uploads)
- A Mapbox account (for maps)

### Installation

    git clone https://github.com/parthmishra-dev/staynest.git
    cd staynest
    npm install

### Environment Variables

Create a .env file in the project root (see .env.example):

    CLOUD_NAME=your_cloudinary_cloud_name
    CLOUD_API_KEY=your_cloudinary_api_key
    CLOUD_API_SECRET=your_cloudinary_api_secret
    MAP_TOKEN=your_mapbox_token
    SECRET=a_long_random_session_secret

### Seed the Database (optional)

    node init/index.js

### Run the App

    node app.js

Then open http://localhost:8080 in your browser.

## Author

**Parth Mishra** - B.Tech CSE, SRM Institute of Science and Technology (2027)
- GitHub: https://github.com/parthmishra-dev
- LinkedIn: https://www.linkedin.com/in/parth-mishra-41968034a

## Screenshots


![StayNest 1](docs/screenshots/Screenshot_2026-12-22_174853.png)

![StayNest 2](docs/screenshots/Screenshot_2026-12-22_175516.png)

![StayNest 3](docs/screenshots/Screenshot_2026-12-22_175547.png)

## Testing

Run the test suite with:

```bash
npm test
```

This runs 5 Joi schema tests covering listing validation.



