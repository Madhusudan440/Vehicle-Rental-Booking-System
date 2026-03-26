const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());

// Proxy requests to the respective microservices
app.use('/api/vehicles', createProxyMiddleware({ target: 'http://127.0.0.1:5002', changeOrigin: true }));
app.use('/api/bookings', createProxyMiddleware({ target: 'http://127.0.0.1:5003', changeOrigin: true }));

// For auth routes like /api/signup and /api/login, we map /api directly to user-service /api
app.use('/api', createProxyMiddleware({ target: 'http://127.0.0.1:5001', changeOrigin: true }));

app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
    console.log(`Routing /api/vehicles to port 5002`);
    console.log(`Routing /api/bookings to port 5003`);
    console.log(`Routing /api/* (auth) to port 5001`);
});
