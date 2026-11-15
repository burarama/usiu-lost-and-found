const express = require('express');
const hbs = require('hbs');
const path = require('path');

const itemRoutes = require('./routes/items');

const app = express();
const PORT = process.env.PORT || 3000;

// Set Handlebars as the view engine
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
app.set('view options', { layout: 'layouts/main' });

// Register partials directory
hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

// Register custom Handlebars helpers for conditional UI rendering
hbs.registerHelper('eq', (a, b) => a === b);
hbs.registerHelper('neq', (a, b) => a !== b);
hbs.registerHelper('uppercase', (str) => (str ? str.toUpperCase() : ''));

// Middleware to parse form submissions & JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files (CSS, client-side JS, uploads)
app.use(express.static(path.join(__dirname, 'public')));

// Use application routes
app.use('/', itemRoutes);

// 404 fallback page
app.use((req, res) => {
  res.status(404).render('home', {
    title: 'Page Not Found | USIU-Africa Lost & Found',
    errorMessage: 'The page you requested could not be found.'
  });
});

app.listen(PORT, () => {
  console.log(`USIU-Africa Lost & Found server running at http://localhost:${PORT}`);
});
