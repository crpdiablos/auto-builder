
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.render('index'));
app.get('/login', (req, res) => res.render('login'));
app.get('/signup', (req, res) => res.render('signup'));
app.get('/about', (req, res) => res.render('about'));
app.get('/faq', (req, res) => res.render('faq'));
app.get('/contact', (req, res) => res.render('contact'));

app.listen(PORT, () => console.log(`🚀 asskfans running on port ${PORT}`));
