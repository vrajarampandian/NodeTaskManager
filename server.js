const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Node.js Task Manager!');
});

app.get('/tasks', (req, res) => {
    res.json([
        { id: 1, title: 'Learn Node.js', completed: false },
        { id: 2, title: 'Practice Codex', completed: false }
    ]);
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});