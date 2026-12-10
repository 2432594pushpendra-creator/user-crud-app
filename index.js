const express = require('express');
const app = express();
const path = require('path');
const ejs = require('ejs');
const mongoose = require('mongoose');
const userModel = require('./model/user');

mongoose.connect('mongodb://localhost:27017/mydatabase');

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
  res.render('index');
});

app.get('/read' , async (req, res) => {
  let users = await userModel.find();
  res.render('read', { users });
  });



app.post('/create', async (req, res) => {
    let { name, email, image } = req.body;   // this line creates the variables

    let createdUser = await userModel.create({ name, email, image });
    res.redirect('/read');
});


app.get('/delete/:id', async (req, res) => {
    let { id } = req.params;
    await userModel.findByIdAndDelete(id);
    res.redirect('/read');
});

// Show the edit form, filled with the user's current data
app.get('/edit/:id', async (req, res) => {
    let user = await userModel.findById(req.params.id);
    res.render('edit', { user });
});

// Save the changes from the edit form
app.post('/update/:id', async (req, res) => {
    let { name, email, image } = req.body;
    await userModel.findByIdAndUpdate(
        req.params.id,
        { name, email, image },
        { new: true }
    );
    res.redirect('/read');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});