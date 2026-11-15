# USIU-Africa Lost-and-Found Management System

A web application built for the **USIU-Africa community** to report lost or found personal belongings around campus, search and filter existing records, and facilitate safe returns through ownership verification.

## Features
- **Live Campus Dashboard:** Displays real-time counts of lost, found, and reunited items stored dynamically in `data/items.json`.
- **Report Lost or Found Items:** Allows students and staff to log items with campus locations (Library, Freida Brown Student Center, Chandaria School of Business, Science Complex, etc.) and a hidden security detail.
- **Search & Multi-Filter Browse:** Filter records by keyword, report type (`Lost` / `Found`), category, campus location, and status (`Open`, `Pending Claim`, `Returned`).
- **Safe Return Verification:** Keeps identifying marks hidden until a claimant submits proof of ownership and their `@usiu.ac.ke` details.

## Tech Stack
- **Back-End:** Node.js, Express.js
- **Templating Engine:** Handlebars (`hbs`)
- **Data Persistence:** Local JSON file (`data/items.json`)
- **Front-End:** HTML5, CSS3, Vanilla JavaScript

## Folder Structure
```text
usiu-lost-and-found/
├── data/
│   └── items.json          # JSON database for lost & found records
├── public/
│   ├── css/style.css       # Custom USIU-Africa styling
│   └── js/main.js          # Client-side validation & interactivity
├── routes/
│   └── items.js            # Express route handlers
├── utils/
│   └── fileHandler.js      # JSON read/write utility functions
├── views/
│   ├── layouts/main.hbs    # Base HTML layout
│   ├── partials/           # Navbar and footer partials
│   ├── home.hbs            # Home dashboard
│   ├── items.hbs           # Browse & filter view
│   ├── report.hbs          # Report lost/found item form
│   └── item-detail.hbs     # Item details & claim verification
├── app.js                  # Application entry point
└── package.json            # Dependencies & scripts
```

## How to Run Locally
1. Navigate to the project directory:
   ```bash
   cd usiu-lost-and-found
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open your browser and visit **`http://localhost:3000`**.
