const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});
app.get(['/float', '/KrykunenkoLab10-1.htm'], (req, res) => {
    res.sendFile(path.join(__dirname, 'KrykunenkoLab10-1.htm'));
});
app.get(['/flexbox', '/KrykunenkoLab10-2.htm'], (req, res) => {
    res.sendFile(path.join(__dirname, 'KrykunenkoLab10-2.htm'));
});
app.get(['/grid', '/KrykunenkoLab10-3.htm'], (req, res) => {
    res.sendFile(path.join(__dirname, 'KrykunenkoLab10-3.htm'));
});
app.get('/common.css', (req, res) => {
    res.sendFile(path.join(__dirname, 'common.css'));
});
app.get(['/index.html', '/register.html', '/git_commands.html', '/blog.css'], (req, res) => {
    res.sendFile(path.join(__dirname, req.path.slice(1)));
});
app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});
