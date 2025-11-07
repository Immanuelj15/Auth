// server/server.js
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');

// Initialize Express app
const app = express();

// Connect to Database
connectDB();

// Init Middleware
// This allows us to accept JSON data in req.body
app.use(express.json());
// Use CORS to allow requests from your React frontend
app.use(cors());

// Define Routes
app.use('/api/auth', require('./routes/auth'));
// We'll add a protected route later
app.use('/api/dashboard', require('./routes/dashboard')); // Example protected route


app.get('/', (req, res) => res.send('API Running'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));