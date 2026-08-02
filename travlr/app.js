require('./app_server/data/db');
require('./models/trips');

const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();
const port = 3000;

// Import routes
const routes = require('./app_server/routes/index');
const apiRoutes = require('./app_api/routes');

// View engine setup
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Register partials
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', routes);
app.use('/api', apiRoutes);

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});