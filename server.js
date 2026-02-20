const express = require('express');
const db = require('./config/db');

const dotenv = require('dotenv');
dotenv.config();

// Middleware
const app = express();
app.use(express.json());

// routes
const testRoutes = require('./routes/testRoutes');
app.use('/tests', testRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});