// Define GET, POST, PUT, DELETE routes for /users with in memoryarray to store user data
// User data to be stored in key value format with fields ID and name
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let users = [];
let nextId = 1;

// GET /users - Retrieve all users
app.get('/users', (req, res) => {
    res.json(users);
});

// POST /users - Create a new user
app.post('/users', (req, res) => {
    const user = { id: nextId++, name: req.body.name };
    users.push(user);
    res.status(201).json(user);
});

// PUT /users/:id - Update a user by ID
app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (user) {
        user.name = req.body.name;
        res.json(user);
    } else {
        res.status(404).send('User not found');
    }
});

// DELETE /users/:id - Delete a user by ID
app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        users.splice(userIndex, 1);
        res.status(204).send();
    } else {
        res.status(404).send('User not found');
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});             
