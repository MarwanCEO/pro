
const express = require('express');
const fs = require('fs');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(bodyParser.json());

const SECRET_KEY = 'polino-secret-key';

const USERS_FILE = path.join(__dirname, 'users.json');
const CLIENTS_FILE = path.join(__dirname, 'clients.json');

function readData(filePath) {
    if (!fs.existsSync(filePath)) return [];
    const data = fs.readFileSync(filePath);
    return JSON.parse(data || '[]');
}

function writeData(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Token required' });

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ message: 'Invalid token' });
        req.user = user;
        next();
    });
}

app.post('/signup', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password)
        return res.status(400).json({ message: 'Username and password required' });

    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password) || password.length < 6)
        return res.status(400).json({ message: 'Password must contain uppercase, number, and be at least 6 chars' });

    const users = readData(USERS_FILE);
    if (users.find(u => u.username === username))
        return res.status(400).json({ message: 'Username already exists' });

    const hashed = bcrypt.hashSync(password, 10);
    users.push({ username, password: hashed });
    writeData(USERS_FILE, users);

    res.json({ message: 'User created successfully' });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const users = readData(USERS_FILE);
    const user = users.find(u => u.username === username);

    if (!user || !bcrypt.compareSync(password, user.password))
        return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token });
});

app.post('/clients', authenticateToken, (req, res) => {
    const { name, phone, email, address } = req.body;
    if (!name || !phone)
        return res.status(400).json({ message: 'Name and phone are required' });

    const clients = readData(CLIENTS_FILE);
    const newClient = {
        id: Date.now(),
        name,
        phone,
        email: email || '',
        address: address || '',
        createdAt: new Date()
    };
    clients.push(newClient);
    writeData(CLIENTS_FILE, clients);

    res.json({ message: 'Client added successfully', client: newClient });
});

app.get('/clients', authenticateToken, (req, res) => {
    const clients = readData(CLIENTS_FILE);
    res.json(clients);
});


app.get('/clients/search', authenticateToken, (req, res) => {
    const { name, phone } = req.query;
    let clients = readData(CLIENTS_FILE);

    if (name) clients = clients.filter(c => c.name.toLowerCase().includes(name.toLowerCase()));
    if (phone) clients = clients.filter(c => c.phone.includes(phone));

    res.json(clients);
});


app.put('/clients/:id', authenticateToken, (req, res) => {
    const id = parseInt(req.params.id);
    const { name, phone, email, address } = req.body;

    let clients = readData(CLIENTS_FILE);
    const clientIndex = clients.findIndex(c => c.id === id);
    if (clientIndex === -1) return res.status(404).json({ message: 'Client not found' });

    clients[clientIndex] = {
        ...clients[clientIndex],
        name: name || clients[clientIndex].name,
        phone: phone || clients[clientIndex].phone,
        email: email || clients[clientIndex].email,
        address: address || clients[clientIndex].address
    };

    writeData(CLIENTS_FILE, clients);
    res.json({ message: 'Client updated', client: clients[clientIndex] });
});

app.delete('/clients/:id', authenticateToken, (req, res) => {
    const id = parseInt(req.params.id);
    let clients = readData(CLIENTS_FILE);
    const newClients = clients.filter(c => c.id !== id);

    if (clients.length === newClients.length)
        return res.status(404).json({ message: 'Client not found' });

    writeData(CLIENTS_FILE, newClients);
    res.json({ message: 'Client deleted' });
});


app.get('/clients/sort', authenticateToken, (req, res) => {
    const { order } = req.query; // asc أو desc
    let clients = readData(CLIENTS_FILE);

    clients.sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return order === 'asc' ? dateA - dateB : dateB - dateA;
    });

    res.json(clients);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`POLINO CRM running on http://localhost:${PORT}`);
});
