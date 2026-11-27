const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send(`<!DOCTYPE html><html lang="uk"><meta charset="UTF-8"><title>Лабораторна №10</title><body style="font-family:Arial;background:#FFFFCC;color:#330066"><h2>Лабораторна робота №10</h2><p><a href="/float">Float</a></p><p><a href="/flexbox">Flexbox</a></p><p><a href="/grid">Grid</a></p></body></html>`);
});
app.get('/float', (req, res) => {
    res.sendFile(path.join(__dirname, 'KrykunenkoLab10-1.htm'));
});
app.get('/flexbox', (req, res) => {
    res.sendFile(path.join(__dirname, 'KrykunenkoLab10-2.htm'));
});
app.get('/grid', (req, res) => {
    res.sendFile(path.join(__dirname, 'KrykunenkoLab10-3.htm'));
});
app.get('/common.css', (req, res) => {
    res.sendFile(path.join(__dirname, 'common.css'));
});
app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});
