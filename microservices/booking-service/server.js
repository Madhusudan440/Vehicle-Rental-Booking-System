const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
const PORT = 5003;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// Gateway passes `/api/bookings/*` to here
app.use('/api/bookings', bookingRoutes);

// Server Listen
app.listen(PORT, () => console.log(`Booking Microservice running on port ${PORT}`));
