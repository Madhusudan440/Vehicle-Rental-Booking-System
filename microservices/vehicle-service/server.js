const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const vehicleRoutes = require('./routes/vehicleRoutes');

const app = express();
const PORT = 5002;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Main API Route
// Note: API Gateway routes `/api/vehicles/*` to `/`, or `/api/vehicles` depending on setup.
// Actually `http-proxy-middleware` preserves the original path `/api/vehicles`.
// Let's check api-gateway: `app.use('/api/vehicles', createProxyMiddleware(...))`
// This routes `/api/vehicles/something` to `http://127.0.0.1:5002/api/vehicles/something` normally unless `pathRewrite` is used.
// Let's just make the microservice listen on `/api/vehicles` internally too.
app.use('/api/vehicles', vehicleRoutes);

// Fix for /api base paths
app.listen(PORT, () => console.log(`Vehicle Microservice running on port ${PORT}`));
