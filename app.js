const express = require('express');
const path = require('path');
const temperatureRoutes = require('./src/routes/temperatureRoutes');
const logger = require('./src/middleware/logger');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger); 
app.use(express.static(path.join(__dirname, 'public')));


app.use('/api', temperatureRoutes);


app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

module.exports = app;