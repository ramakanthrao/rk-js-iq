const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Import question data
const javascriptQuestions = require('./data/javascript-questions');
const advancedJsQuestions = require('./data/advanced-js-questions');
const reactQuestions = require('./data/react-questions');

// API endpoint to get all questions
app.get('/api/questions', (req, res) => {
    res.json({
        javascript: javascriptQuestions,
        advancedJs: advancedJsQuestions,
        react: reactQuestions
    });
});

// API endpoint to get questions by category
app.get('/api/questions/:category', (req, res) => {
    const { category } = req.params;
    const categoryMap = {
        'javascript': javascriptQuestions,
        'advanced-js': advancedJsQuestions,
        'react': reactQuestions
    };
    
    if (categoryMap[category]) {
        res.json(categoryMap[category]);
    } else {
        res.status(404).json({ error: 'Category not found' });
    }
});

// Serve the main HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

function startServer(port) {
    const server = app.listen(port, () => {
        console.log(`Interviewer Questions App running at http://localhost:${port}`);
    }).on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.log(`Port ${port} is in use, trying port ${port + 1}...`);
            startServer(port + 1);
        } else {
            console.error('Server error:', err);
        }
    });
}

startServer(PORT);
