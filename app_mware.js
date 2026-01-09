// Define GET, POST, PUT, DELETE routes for /users with in memory array to store user data
// User data to be stored in key value format with fields ID and name
// Enhanced with security middleware: CORS and Token-based Authentication
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let users = [];
let nextId = 1;

// ===== SECURITY MIDDLEWARE =====

// CORS Middleware - Allow cross-origin requests from specified origins
const corsMiddleware = (req, res, next) => {
    // Allow requests from specific origin (update as needed)
    const allowedOrigins = ['http://localhost:3000', 'http://localhost:5000', 'http://localhost:8000'];
    const origin = req.headers.origin;
    
    if (allowedOrigins.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    }
    
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
};

// Token-based Authentication Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
    
    // For demo purposes, valid tokens are simple strings
    const validTokens = ['secret-token-123', 'admin-token-456', 'user-token-789'];
    
    if (!token) {
        return res.status(401).json({ message: 'Access token required' });
    }
    
    if (!validTokens.includes(token)) {
        return res.status(403).json({ message: 'Invalid or expired token' });
    }
    
    next();
};

// Apply CORS middleware globally
app.use(corsMiddleware);

// ===== API ROUTES =====

// GET /users - Retrieve all users (Public endpoint)
app.get('/users', (req, res) => {
    res.json(users);
});

// POST /users - Create a new user (Protected endpoint)
app.post('/users', authenticateToken, (req, res) => {
    if (!req.body.name) {
        return res.status(400).json({ message: 'Name is required' });
    }
    const user = { id: nextId++, name: req.body.name };
    users.push(user);
    res.status(201).json(user);
});

// PUT /users/:id - Update a user by ID (Protected endpoint)
app.put('/users/:id', authenticateToken, (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (user) {
        user.name = req.body.name;
        res.json(user);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

// DELETE /users/:id - Delete a user by ID (Protected endpoint)
app.delete('/users/:id', authenticateToken, (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        users.splice(userIndex, 1);
        res.status(204).send();
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

app.listen(port, () => {
    console.log(`Secure Server running at http://localhost:${port}/`);
    console.log('Protected endpoints (POST, PUT, DELETE) require Authorization header');
    console.log('Example: Authorization: Bearer secret-token-123');
});
