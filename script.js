const express = require('express');
const path = require('path');
const app = express();
const fs = require('fs');
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

// Set EJS
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    fs.readdir("./files", (err, files) => {
        res.render('index', { files:files });
    });
});

app.post('/card', (req, res) => { 
    fs.writeFile(`./files/${req.body.Title.split(' ').join('')}.txt`, req.body.Description, (err) => {
        res.redirect('/');
    });
});

app.get('/files/:filename', (req, res) => {
    const filename = req.params.filename;
    fs.readFile(`./files/${filename}`, 'utf8', (err, data) => {
        res.render('viewmore', { title: filename.replace('.txt', ''), description: data }); 
    });
    
});

app.get('/edit/:filename', (req, res) => {
    const filename = req.params.filename;
    fs.readFile(`./files/${filename}`, 'utf8', (err, data) => {
        res.render('edit', { title: filename.replace('.txt', ''), description: data }); 
    }); 
});

app.post('/edit', (req, res) => {
    fs.rename(`./files/${req.body.previousName.split(' ').join('')}.txt`, `./files/${req.body.newName.split(' ').join('')}.txt`, (err) => {
        res.redirect('/');
    });
});



app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});