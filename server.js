const http = require('http');
const fs = require('fs');
const path = require('path');

const talks = [
    {
        title: 'Introduction to Node.js',
        speakers: ['John Doe'],
        category: ['Node.js', 'JavaScript'],
        duration: 60,
        description: 'A beginner-friendly introduction to Node.js.'
    },
    {
        title: 'Building Web APIs with Express',
        speakers: ['Jane Smith'],
        category: ['Node.js', 'Express', 'API'],
        duration: 60,
        description: 'Learn how to build powerful web APIs with Express.'
    },
    {
        title: 'Frontend Development with React',
        speakers: ['Peter Jones'],
        category: ['React', 'JavaScript', 'Frontend'],
        duration: 60,
        description: 'An overview of modern frontend development with React.'
    },
    {
        title: 'State Management in React with Redux',
        speakers: ['Mary Johnson', 'David Williams'],
        category: ['React', 'Redux', 'State Management'],
        duration: 60,
        description: 'Deep dive into state management in React applications using Redux.'
    },
    {
        title: 'Introduction to Docker and Containers',
        speakers: ['Chris Brown'],
        category: ['Docker', 'Containers', 'DevOps'],
        duration: 60,
        description: 'Learn the basics of Docker and how to use containers in your development workflow.'
    },
    {
        title: 'Deploying Node.js Applications',
        speakers: ['Sarah Green'],
        category: ['Node.js', 'Deployment', 'DevOps'],
        duration: 60,
        description: 'A practical guide to deploying Node.js applications to the cloud.'
    }
];

const server = http.createServer((req, res) => {
    if (req.url === '/api/talks') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(talks));
    } else {
        let filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
        let extname = path.extname(filePath);
        let contentType = 'text/html';

        switch (extname) {
            case '.js':
                contentType = 'text/javascript';
                break;
            case '.css':
                contentType = 'text/css';
                break;
        }

        fs.readFile(filePath, (err, content) => {
            if (err) {
                if (err.code == 'ENOENT') {
                    res.writeHead(404);
                    res.end('File not found');
                } else {
                    res.writeHead(500);
                    res.end('Server error');
                }
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content, 'utf-8');
            }
        });
    }
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
